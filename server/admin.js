import express from 'express';
import {db} from "./db.js";
import bcrypt from "bcrypt";
import {SALT_ROUNDS} from "./user.js";
const router = express.Router();


const postGame = db.prepare(`
    INSERT INTO games (name, desc, runtimeEnv,img,thumbImg,data)
    VALUES (?,?,?,?,?,?)
    ON CONFLICT DO NOTHING
`);
const newUser = db.prepare(`
    INSERT INTO users (username, password, forcePasswordUpdate,dateCreated,dateLastLogin,role)
    VALUES (?, '${await bcrypt.hash("password", SALT_ROUNDS)}',1,?,null,'user')
    ON CONFLICT DO NOTHING;
`);
const updateGame = db.prepare('UPDATE games SET data = ? WHERE id = ?');
const getRole = db.prepare("SELECT role FROM users where id = ?");

const checkAdmin = (req, res, next) => {
    if (req.session.userId===undefined) {
        return res.status(401).send('Unauthorized');
    }
    let role = getRole.get(req.session.userId).role;
    if(role==="admin") {
        next();
    }else{
        return res.status(401).send('Unauthorized');
    }
};

router.use(checkAdmin);

router.post('/new_game', (req, res) => {

    postGame.run(req.body.name,req.body.desc,req.body.runtime,"/protected/placeholder.png","/protected/placeholder.png",req.body.data);
    res.sendStatus(204);
});


router.post('/new_user', (req, res) => {
    newUser.run(req.body.username, Math.floor(Date.now() / 1000))
    res.sendStatus(204);
});

router.post('/update_game', (req, res) => {
    updateGame.run(req.body.data, req.body.id)
    res.sendStatus(204);
});


export default router;