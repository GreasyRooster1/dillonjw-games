import router from "./games.js";

router.get('/', (req, res) => {
    res.json([{ id: 1, name: 'Alice' }]);
});

router.get('/:id', (req, res) => {
    res.json({ id: req.params.id, name: 'Alice' });
});

router.get("/me", (req, res) => res.json({ id: req.session.userId }));


export async function checkCredentials(username, password) {
    return username === "test" && password === "change-me" ? { id: 1 } : null;
}

export default router;