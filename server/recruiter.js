import {unixTime} from "./util.js";
import {db} from "./db.js";
import express from "express";
import {SALT_ROUNDS} from "./user.js";
import bcrypt from "bcrypt";

const router = express.Router();

const newUser = db.prepare(`
    INSERT INTO users (username, password, forcePasswordUpdate,dateCreated,dateLastLogin,role)
    VALUES (?, '${await bcrypt.hash("password", SALT_ROUNDS)}',1,?,null,'user')
    ON CONFLICT DO NOTHING;
`);
const getRole = db.prepare("SELECT role FROM users where id = ?");

const checkRecruiter = (req, res, next) => {
    if (req.session.userId===undefined) {
        return res.status(401).send('Unauthorized');
    }
    let role = getRole.get(req.session.userId).role;
    if(role==="recruiter"||role==="admin") {
        next();
    }else{
        return res.status(401).send('Unauthorized');
    }
};

router.use(checkRecruiter);

router.post('/new_user', (req, res) => {
    newUser.run(req.body.username, unixTime())
    res.sendStatus(204);
});

export default router;