import express from 'express';
import {db} from "./server.js";
const router = express.Router();

db.exec(`
  CREATE TABLE IF NOT EXISTS games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    desc TEXT,
    runtime TEXT NOT NULL,
    data TEXT NOT NULL
  )
`);

const getAllGames = db.prepare('SELECT * FROM games');

router.get('/', (req, res) => {
    let games = getAllGames.all();
    res.json(games);
});

router.get('/:id', (req, res) => {
    res.json({ id: req.params.id, name: 'Alice' });
});

export default router;