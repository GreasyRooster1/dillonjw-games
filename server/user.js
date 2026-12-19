import router from "./games.js";
import {db} from "./db.js";
import bcrypt from 'bcrypt';
import {unixTime} from "./util.js";

export const SALT_ROUNDS = 12;
const SERVER_CREATION_DATE = unixTime();

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    forcePasswordUpdate INT NOT NULL DEFAULT 0,
    dateCreated INTEGER NOT NULL,
    dateLastLogin INTEGER,
    role TEXT NOT NULL DEFAULT 'user',
    recruitedBy INTEGER NOT NULL DEFAULT 0,
    isActive INTEGER NOT NULL DEFAULT 1
  );
  INSERT INTO users (id, username, password, forcePasswordUpdate,dateCreated,dateLastLogin,role)
  VALUES (0, 'admin', '${await bcrypt.hash("password", SALT_ROUNDS)}',1,${SERVER_CREATION_DATE},null,'admin')
  ON CONFLICT DO NOTHING;
`);
try{db.exec("ALTER TABLE users ADD COLUMN recruitedBy INTEGER NOT NULL DEFAULT 0;")}catch(e){}
try{db.exec("ALTER TABLE users ADD COLUMN isActive INTEGER NOT NULL DEFAULT 1;")}catch(e){}

const findUser = db.prepare('SELECT * FROM users WHERE id = ? LIMIT 1');
const updatePassword = db.prepare('UPDATE users SET password = ? WHERE id = ?');
const getUserPassword = db.prepare("SELECT password FROM users WHERE username = ?");
const getUserId = db.prepare("SELECT id FROM users WHERE username = ?");
const removeResetReq = db.prepare("UPDATE users SET forcePasswordUpdate = 0 WHERE id = ?");

router.get("/me", (req, res) => {
    console.log(req.session)
    let data = findUser.get(req.session.userId)
    console.log(data)
    res.json(data)
});

router.post("/change_password", async (req, res) => {
    let password;
    if (req.query.password) {
        password = req.query.password;
    }else{
        password = req.body.password;
    }
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    updatePassword.run(hashedPassword,req.session.userId)
    removeResetReq.run(req.session.userId)
    res.sendStatus(204)
});

export async function checkCredentials(username, password) {
    let passwordHash = getUserPassword.get(username);
    if (!passwordHash&&!passwordHash.password) {
        return null;
    }
    if(await bcrypt.compare(password,passwordHash.password)) {
        let id = getUserId.get(username)
        return id?id.id:null;
    }
}

export default router;