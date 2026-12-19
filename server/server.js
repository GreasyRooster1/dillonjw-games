// server.js
import express from "express";
import session from "express-session";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {checkCredentials} from "./user.js";
import gamesRoutes from "./games.js";
import userRoutes from "./user.js";
import adminRoutes from "./admin.js";
import recruiterRoutes from "./recruiter.js";
import {DatabaseSync} from "node:sqlite";
import {db} from "./db.js";
import {unixTime} from "./util.js";
import { RedisStore } from "connect-redis"; // v8+. On v7: import RedisStore from "connect-redis";
import { createClient } from "redis";
import createMemoryStore from "memorystore";
import "dotenv/config";

const isProd = process.env.NODE_ENV === "production";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

const updateLoginTime = db.prepare("UPDATE users SET dateLastLogin = ? WHERE id = ?");

const MemoryStore = createMemoryStore(session);

app.use(express.json());
app.use(express.urlencoded({ limit: '10mb',extended: true }));
app.use(
    session({
        store: new MemoryStore({
            checkPeriod: 1000 * 60 * 60 * 24, // prune expired sessions every 24h
        }),
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: { maxAge: 1000 * 60 * 60 * 24 }, // 1 day
    })
);
if (isProd) app.set("trust proxy", 1);

// ---------- Dev only: Vite serves modules and hot reload, but not pages ----------
let vite;
if (!isProd) {
    const { createServer } = await import("vite");
    vite = await createServer({ server: { middlewareMode: true }, appType: "custom" });
    app.use((req, res, next) =>
        req.headers["sec-fetch-dest"] === "document" ? next() : vite.middlewares(req, res, next)
    );
}

async function sendDevHtml(file, req, res) {
    const html = await fs.readFile(path.join(__dirname, file), "utf8");
    res.type("html").send(await vite.transformIndexHtml(req.originalUrl, html));
}

// ---------- Public: login page and login API ----------
app.get("/login", (req, res) => {
    if (req.session.userId!==undefined) return res.redirect("/home");
    if (!isProd) return sendDevHtml("../login.html", req, res);
    res.sendFile(path.join(__dirname, "../dist/login/login.html"));
});
if (isProd) {
    app.use("/login/assets", express.static(path.join(__dirname, "../dist/login/assets")));
}

app.post("/api/login", async (req, res) => {
    const userId = await checkCredentials(req.body.username, req.body.password);
    if (userId===null||userId===undefined) return res.sendStatus(401);
    req.session.regenerate(err => {
        if (err) return res.sendStatus(500);
        req.session.userId = userId;
        updateLoginTime.run(unixTime(),userId);

        req.session.save((err) => {
            if (err) return res.sendStatus(500);
            res.redirect(303, '/home');
        });
    });
});

app.post("/api/logout", (req, res) => {
    req.session.destroy(() => res.sendStatus(204));
});

// ---------- Everything below requires login ----------
app.use((req, res, next) => {
    if (req.session.userId!==undefined) {
        res.set("Cache-Control", "private, no-store");
        return next();
    }
    return req.accepts("html") ? res.redirect("/login") : res.sendStatus(401);
});

app.use("/api/users",userRoutes);
app.use("/api/games",gamesRoutes);
app.use("/api/recruiter",recruiterRoutes);
app.use("/api/admin",adminRoutes);


// ---------- The main React app ----------
if (!isProd) {
    app.use((req, res) => sendDevHtml("../index.html", req, res));
    app.use("/protected", express.static(path.join(__dirname, "../public/protected")));
} else {
    app.use(express.static(path.join(__dirname, "../dist/app"), { index: false }));
    app.use((req, res) => res.sendFile(path.join(__dirname, "../dist/app/index.html")));
    app.use("/protected", express.static(path.join(__dirname, "../dist/protected")));
}

app.listen(3000, () => console.log("http://localhost:3000"));