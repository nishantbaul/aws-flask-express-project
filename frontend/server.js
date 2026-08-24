const express = require("express");

const app = express();

app.use(express.static("public"));

app.get("/health", (req, res) => {
    res.json({
        message: "Express frontend is running!"
    });
});

app.listen(3000, "0.0.0.0", () => {
    console.log("Frontend running on port 3000");
});