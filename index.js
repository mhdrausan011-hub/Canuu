const express = require("express");
const fetch = require("node-fetch");
const app = express();
const PORT = process.env.PORT || 3000;

const SECRET_KEY = process.env.SECRET_KEY || "ganti_password_ini";

app.use((req, res, next) => {
    const key = req.headers["x-secret-key"];
    if (key !== SECRET_KEY) {
        return res.status(403).json({ error: "Forbidden" });
    }
    next();
});

app.get("/v2/users/:userId/games", async (req, res) => {
    try {
        const url = `https://games.roblox.com/v2/users/${req.params.userId}/games?accessFilter=Public&limit=50`;
        const response = await fetch(url, { headers: { "Accept": "application/json" } });
        res.json(await response.json());
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/v1/games/:gameId/game-passes", async (req, res) => {
    try {
        const url = `https://games.roblox.com/v1/games/${req.params.gameId}/game-passes?limit=100&sortOrder=Asc`;
        const response = await fetch(url, { headers: { "Accept": "application/json" } });
        res.json(await response.json());
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));