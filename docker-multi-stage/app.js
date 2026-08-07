const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Docker Multi Stage Build Working!");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
