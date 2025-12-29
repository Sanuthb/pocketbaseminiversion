const express = require("express");
const cors = require("cors");
const db = require("./db");
const bcrypt = require("bcrypt");
const { createToken, auth } = require("./auth");

const app = express();
app.use(cors());
app.use(express.json());

/* ---------- AUTH ---------- */

app.post("/register", async (req, res) => {
  const { email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);

  db.run(
    "INSERT INTO users (email, password) VALUES (?, ?)",
    [email, hash],
    function (err) {
      if (err) return res.status(400).json({ error: "User exists" });
      res.json({ id: this.lastID });
    }
  );
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
    if (!user) return res.status(401).json({ error: "Invalid" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ error: "Wrong password" });

    res.json({ token: createToken(user) });
  });
});

/* ---------- COLLECTIONS ---------- */

app.post("/collections", auth, (req, res) => {
  const { name } = req.body;
  db.run("INSERT INTO collections (name) VALUES (?)", [name], function () {
    res.json({ id: this.lastID });
  });
});

app.get("/collections", (req, res) => {
  db.all("SELECT * FROM collections", [], (err, rows) => {
    res.json(rows);
  });
});

/* ---------- RECORDS ---------- */

app.post("/collections/:name/records", auth, (req, res) => {
  const { name } = req.params;
  const data = JSON.stringify(req.body);

  db.get("SELECT id FROM collections WHERE name = ?", [name], (err, col) => {
    if (!col) return res.status(404).json({ error: "Collection not found" });

    db.run(
      "INSERT INTO records (collection_id, data) VALUES (?, ?)",
      [col.id, data],
      function () {
        res.json({ id: this.lastID });
      }
    );
  });
});

app.get("/collections/:name/records", (req, res) => {
  db.get("SELECT id FROM collections WHERE name = ?", [req.params.name], (err, col) => {
    if (!col) return res.json([]);

    db.all(
      "SELECT * FROM records WHERE collection_id = ?",
      [col.id],
      (err, rows) => {
        res.json(rows.map(r => ({ id: r.id, ...JSON.parse(r.data) })));
      }
    );
  });
});

/* ---------- START ---------- */

app.listen(3000, () => {
  console.log("🚀 Mini PocketBase running on http://localhost:3000");
});
