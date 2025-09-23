const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Root route
app.get("/", (req, res) => {
    res.send("Hello from AWS!");
});

// Simple test API
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "API is working!",
        timestamp: new Date()
    });
});
app.get("/api/narender", (req, res) => {
    res.json({
        success: true,
        message: "Hello this is narender! updated",
        timestamp: new Date()
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
