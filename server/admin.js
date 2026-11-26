import express from 'express';
import {db} from "./db.js";
const router = express.Router();


const postGame = db.prepare(`
    INSERT INTO games (name, desc, runtimeEnv,img,data)
    VALUES (?,?,?,?,?)
    ON CONFLICT DO NOTHING
`);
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
    console.log("add game")
    postGame.run(req.body.name,req.body.desc,req.body.runtime,"/protected/placeholder.png",req.body.data);
    res.sendStatus(204);
});


export default router;