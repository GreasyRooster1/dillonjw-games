// server.js
import express from "express";
import session from "express-session";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const isProd = process.env.NODE_ENV === "production";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: process.env.SESSION_SECRET || "dev-only-secret",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, secure: isProd, sameSite: "lax" },
    // In production, add a store (e.g. connect-redis).
}));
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
    if (req.session.userId) return res.redirect("/home");
    if (!isProd) return sendDevHtml("login.html", req, res);
    res.sendFile(path.join(__dirname, "dist/login/login.html"));
});
if (isProd) {
    app.use("/login/assets", express.static(path.join(__dirname, "dist/login/assets")));
}

app.post("/api/login", async (req, res) => {
    const user = await checkCredentials(req.body.username, req.body.password);
    if (!user) return res.sendStatus(401);
    req.session.regenerate(err => {
        if (err) return res.sendStatus(500);
        req.session.userId = user.id;
        res.redirect(303, '/home');
    });
});

app.post("/api/logout", (req, res) => {
    req.session.destroy(() => res.sendStatus(204));
});

// ---------- Everything below requires login ----------
app.use((req, res, next) => {
    if (req.session.userId) {
        res.set("Cache-Control", "private, no-store");
        return next();
    }
    return req.accepts("html") ? res.redirect("/login") : res.sendStatus(401);
});

app.get("/api/me", (req, res) => res.json({ id: req.session.userId }));


// ---------- The main React app ----------
if (!isProd) {
    app.use((req, res) => sendDevHtml("index.html", req, res));
} else {
    app.use(express.static(path.join(__dirname, "dist/app"), { index: false }));
    app.use((req, res) => res.sendFile(path.join(__dirname, "dist/app/index.html")));
}

app.listen(3000, () => console.log("http://localhost:3000"));

// Replace with a real lookup; hash passwords with argon2 or bcrypt.
async function checkCredentials(username, password) {
    return username === "test" && password === "change-me" ? { id: 1 } : null;
}