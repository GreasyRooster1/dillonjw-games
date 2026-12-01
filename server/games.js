import express from 'express';
import {db} from "./db.js";
const router = express.Router();

db.exec(`
  CREATE TABLE IF NOT EXISTS games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    desc TEXT,
    runtimeEnv TEXT NOT NULL,
    img TEXT NOT NULL,
    thumbImg TEXT NOT NULL,
    version TEXT NOT NULL,
    dateLastUpdate TEXT NOT NULL,
    dateCreated TEXT NOT NULL,
    featured INTEGER NOT NULL DEFAULT 0,
    isDev INTEGER NOT NULL DEFAULT 0,
    data TEXT NOT NULL
  );
`);
try{db.exec("ALTER TABLE games ADD COLUMN isDev INTEGER NOT NULL DEFAULT 0 ;")}catch(e){}

const getAllGames = db.prepare('SELECT id,name,desc,runtimeEnv,img,thumbImg,version,dateLastUpdate,dateCreated,featured,isDev FROM games');
const getGameById = db.prepare('SELECT * FROM games WHERE id = ?');

router.get('/', (req, res) => {
    let games = getAllGames.all();
    res.json(games);
});

router.get('/single', (req, res) => {
    let id = req.query.id;
    let game = getGameById.get(Number(id));
    res.json(game);
});

router.get('/runtime', (req, res) => {
    let id = req.query.id;
    let game = getGameById.get(Number(id));
    console.log(game);
    if(game.runtimeEnv==="p5js"){
        p5jsRuntime(res,game);
    }else if(game.runtimeEnv==="p5js_raw"){
        p5jsRawRuntime(res,game);
    }else{
        res.sendStatus(404);
    }
});

function p5jsRuntime(res,game){
    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head><script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.11.13/p5.min.js" integrity="sha512-b8J5nFYtXUiiPLfPrmY7MazI+vpftbpZyQX563xMG1kZJPtD9qmkTz68NQshhVHeygVUn8gJnqVypVspHlBDjA==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.11.13/addons/p5.sound.min.js" integrity="sha512-WzkwpdWEMAY/W8WvP9KS2/VI6zkgejR4/KTxTl4qHx0utqeyVE0JY+S1DlMuxDChC7x0oXtk/ESji6a0lP/Tdg==" crossorigin="anonymous" referrerpolicy="no-referrer"></script></head>
    <body>
    <style>
        #parent canvas{
            width:100vmin !important;
            height:100vmin !important;
            margin:auto;
        }
        body{
            overflow: hidden;
            margin:0;
            background: #000;
        }
    </style>
    <div id="parent"></div>
        <script>
            ${game.data}
            
            let __data_setup = setup;
            setup = function() {
                createCanvas(500,500).parent("parent")
                __data_setup();
            }
        </script>
    </body>
    </html>
    `)
}
function p5jsRawRuntime(res,game){
    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head><script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.11.13/p5.min.js" integrity="sha512-b8J5nFYtXUiiPLfPrmY7MazI+vpftbpZyQX563xMG1kZJPtD9qmkTz68NQshhVHeygVUn8gJnqVypVspHlBDjA==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.11.13/addons/p5.sound.min.js" integrity="sha512-WzkwpdWEMAY/W8WvP9KS2/VI6zkgejR4/KTxTl4qHx0utqeyVE0JY+S1DlMuxDChC7x0oXtk/ESji6a0lP/Tdg==" crossorigin="anonymous" referrerpolicy="no-referrer"></script></head>
    <body>
    <style>
        #parent canvas{
            width:100vmin !important;
            height:100vmin !important;
            margin:auto;
        }
        body{
            overflow: hidden;
            margin:0;
            background: #000;
        }
    </style>
    <div id="parent"></div>
        <script>
            ${game.data}
        </script>
    </body>
    </html>
    `)
}

export default router;