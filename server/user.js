import router from "./games.js";
import {db} from "./db.js";
import bcrypt from 'bcrypt';

const SALT_ROUNDS = 12;

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    password TEXT NOT NULL,
    forcePasswordUpdate INT NOT NULL DEFAULT 0,
    dateCreated INTEGER NOT NULL,
    dateLastLogin INTEGER
  )
`);

const findUser = db.prepare('SELECT * FROM users WHERE id = ?');
const updatePassword = db.prepare('UPDATE users SET password = ? WHERE id = ?');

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
    return username === "test" && password === "change-me" ? { id: 1 } : null;
}

export default router;