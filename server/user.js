import router from "./games.js";
import {db} from "./db.js";
import bcrypt from 'bcrypt';

const SALT_ROUNDS = 12;
const SERVER_CREATION_DATE = Math.floor(Date.now() / 1000);

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    forcePasswordUpdate INT NOT NULL DEFAULT 0,
    dateCreated INTEGER NOT NULL,
    dateLastLogin INTEGER
  );
  INSERT INTO users (id, username, password, forcePasswordUpdate,dateCreated,dateLastLogin)
  SELECT (0, 'admin', '$2a$12$Oy0DgI0ZNDVW5xXVu/l8H.uk9Om455PfoErJQdBC0neJ8WkqQIj4a',1,${SERVER_CREATION_DATE},null)
  WHERE NOT EXISTS (
    SELECT 1 FROM users WHERE id = 0
);
`);

//admin, password

const findUser = db.prepare('SELECT * FROM users WHERE id = ?');
const updatePassword = db.prepare('UPDATE users SET password = ? WHERE id = ?');
const getUserPassword = db.prepare("SELECT password FROM users WHERE username = ?");
const getUserId = db.prepare("SELECT id FROM users WHERE username = ?");

router.get("/me", (req, res) => {
    let data = findUser.get(req.session.userId)
    res.json(data)
});

router.post("/updatePassword", async (req, res) => {
    const hashedPassword = await bcrypt.hash(req.query.password, SALT_ROUNDS);
    updatePassword.run(hashedPassword,req.session.userId)
    res.sendStatus(204)
});

export async function checkCredentials(username, password) {
    let passwordHash = getUserPassword.get(username);
    if (!passwordHash) {
        return null;
    }
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    if(hashedPassword===passwordHash) {
        let id = getUserId.get(username)
        return id?id:null;
    }
}

export default router;