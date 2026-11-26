import router from "./games.js";

router.get("/me", (req, res) => res.json({ id: req.session.userId }));

export async function checkCredentials(username, password) {
    return username === "test" && password === "change-me" ? { id: 1 } : null;
}

export default router;