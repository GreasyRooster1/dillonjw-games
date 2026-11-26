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
    }
};

router.use(checkAdmin);

router.post('/addGame', (req, res) => {
    postGame.run(req.query.name,req.query.desc,req.query.runtime,);
    res.sendStatus(204);
});


export default router;