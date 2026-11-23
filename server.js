import express from "express";
import session from "express-session";
import path from "node:path";
import { fileURLToPath } from "node:url";

const isProd = process.env.NODE_ENV === "production";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(session({
    secret: process.env.SESSION_SECRET || "dev-only-secret",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, secure: isProd, sameSite: "lax" },
    // In production, add a store (e.g. connect-redis); the default memory store is dev-only.
}));
if (isProd) app.set("trust proxy", 1); // if behind a proxy/load balancer using HTTPS

// ---------- Public routes ----------
const loginPage = (error = "") => `<!doctype html>
<html><body>
  <form method="post" action="/login">
    ${error ? `<p style="color:red">${error}</p>` : ""}
    <input name="email" type="email" placeholder="Email" required>
    <input name="password" type="password" placeholder="Password" required>
    <button>Log in</button>
  </form>
</body></html>`;

app.get("/login", (req, res) => res.send(loginPage()));

app.post("/login", async (req, res) => {
    const user = await checkCredentials(req.body.email, req.body.password);
    if (!user) return res.status(401).send(loginPage("Invalid email or password"));
    req.session.regenerate(err => {
        if (err) return res.sendStatus(500);
        req.session.userId = user.id;
        res.redirect("/");
    });
});

app.post("/logout", (req, res) => {
    req.session.destroy(() => res.redirect("/login"));
});

// ---------- Everything below requires login ----------
app.use((req, res, next) => {
    if (req.session.userId) {
        res.set("Cache-Control", "private, no-store");
        return next();
    }
    return req.accepts("html") ? res.redirect("/login") : res.sendStatus(401);
});

// Your protected API
app.get("/api/me", (req, res) => res.json({ id: req.session.userId }));
// app.use("/api", apiRouter);

// ---------- The React app ----------
if (!isProd) {
    // Dev: Vite runs inside Express, with hot reload, behind the same auth gate
    const { createServer } = await import("vite");
    const vite = await createServer({
        server: { middlewareMode: true },
        appType: "spa",
    });
    app.use(vite.middlewares);
} else {
    // Prod: serve the built files from dist/
    app.use(express.static(path.join(__dirname, "dist"), { index: false }));
    app.use((req, res) => res.sendFile(path.join(__dirname, "dist", "index.html")));
}

app.listen(3000, () => console.log("http://localhost:3000"));

// Replace with a real lookup; hash passwords with argon2 or bcrypt.
async function checkCredentials(email, password) {
    return email === "me@example.com" && password === "change-me" ? { id: 1 } : null;
}