const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const DB_PATH = path.join(__dirname, "db.json");
const IMG_DIR = path.join(__dirname, "img");

const readDb = () => JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));

// GET /inventory
app.get("/inventory", (req, res) => {
  const db = readDb();
  res.json(db.inventory);
});

// GET /inventory/:id
app.get("/inventory/:id", (req, res) => {
  const db = readDb();
  const item = db.inventory.find((i) => i.id === req.params.id);
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json(item);
});

// GET /inventory/:id/photo
app.get("/inventory/:id/photo", (req, res) => {
  const imgPath = path.join(IMG_DIR, `${req.params.id}.png`);
  if (!fs.existsSync(imgPath)) {
    return res.status(404).json({ error: "Photo not found" });
  }
  res.sendFile(imgPath);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
