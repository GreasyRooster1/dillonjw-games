import { DatabaseSync } from 'node:sqlite';
import express from 'express';
const router = express.Router();
const db = new DatabaseSync('app.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL
  )
`);

router.get('/', (req, res) => {
    res.json([{ id: 1, name: 'Alice' }]);
});

router.get('/:id', (req, res) => {
    res.json({ id: req.params.id, name: 'Alice' });
});

export default router;