const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Allow your front-end (any origin, for dev) to call this server
app.use(cors());

app.use(express.static("public"));

// Proxy endpoint — front-end calls this instead of the Bored API directly
app.get("/api/random", async (req, res) => {
  try {
    const response = await fetch("https://bored-api.appbrewery.com/random");

    if (!response.ok) {
      return res.status(response.status).json({ error: "Upstream API failed" });
    }

    const data = await response.json();
    res.json(data); // { activity, type, participants, ... }
  } catch (err) {
    console.error("Fetch error:", err.message);
    res.status(500).json({ error: "Failed to fetch activity" });
  }
});

app.get("/api/img", async (req, res) => {
  try {
    const response = await fetch("https://randomfox.ca/floof/");
    if (!response.ok) return res.status(response.status).json({ error: "Upstream API failed" });

    const data = await response.json();
    res.json(data);                        // ✅ object
  } catch (err) {
    console.error("Image fetch error:", err.message);
    res.status(500).json({ error: "Failed to fetch image" });
  }
});
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

module.exports = app;

