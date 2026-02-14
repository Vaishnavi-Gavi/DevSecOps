const express = require("express");
require("dotenv").config();

const app = express();

app.get("/", (req, res) => {
    res.send("Environment: " + process.env.ENVIRONMENT);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    const url = `http://localhost:${PORT}`;
    console.log (` Server running at: ${url}`);
});