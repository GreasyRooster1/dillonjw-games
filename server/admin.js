import express from 'express';
import {db} from "./db.js";
import bcrypt from "bcrypt";
import {SALT_ROUNDS} from "./user.js";
import {unixTime} from "./util.js";
const router = express.Router();


const postGame = db.prepare(`
    INSERT INTO games (name, desc, runtimeEnv,img,thumbImg,version,dateLastUpdate,dateCreated,data)
    VALUES (?,?,?,?,?,?,?,?,?)
    ON CONFLICT DO NOTHING
`);
const newUser = db.prepare(`
    INSERT INTO users (username, password, forcePasswordUpdate,dateCreated,dateLastLogin,role)
    VALUES (?, '${await bcrypt.hash("password", SALT_ROUNDS)}',1,?,null,'user')
    ON CONFLICT DO NOTHING;
`);
const updateGame = db.prepare('UPDATE games SET data = ?, dateLastUpdate = ?, version=?, isDev=? WHERE id = ?');
const changeImg = db.prepare('UPDATE games SET img = ?, thumbImg = ? WHERE id = ?');
const featureGame = db.prepare('UPDATE games SET featured = ? WHERE id = ?');
const changeUserRole = db.prepare('UPDATE users SET role = ? WHERE id = ?');
const getRole = db.prepare("SELECT role FROM users where id = ?");
const getAllUsers = db.prepare('SELECT id,username,forcePasswordUpdate,dateCreated,dateLastLogin,role FROM users');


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

    postGame.run(req.body.name,req.body.desc,req.body.runtime,"/protected/placeholder.png","/protected/placeholderThumb.png","V1.0",unixTime(),unixTime(),req.body.data);
    res.sendStatus(204);
});


router.post('/new_user', (req, res) => {
    newUser.run(req.body.username, unixTime())
    res.sendStatus(204);
});

router.post('/update_game', (req, res) => {
    updateGame.run(req.body.data, unixTime(), req.body.version, req.body.is_dev==="dev"?1:0, req.body.id)
    res.sendStatus(204);
});

router.post('/update_img', (req, res) => {
    changeImg.run(req.body.main,req.body.thumb, req.body.id)
    res.sendStatus(204);
});

router.get('/get_all_users', (req, res) => {
    res.json(getAllUsers.all());
});

router.post('/feature_game', (req, res) => {
    if(req.body.feature==="yes"){
        featureGame.run(1, req.body.id)
    }else{
        featureGame.run(0, req.body.id)
    }

    res.sendStatus(204);
});

router.post('/change_user_role', (req, res) => {
    changeUserRole.run(req.query.role, req.query.id)
    res.sendStatus(204);
});



export default router;