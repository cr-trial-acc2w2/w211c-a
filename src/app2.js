const express = require("express");
const app = express();
app.get("/user/:id", (req, res) => {
  const q = "SELECT * FROM users WHERE id = '" + req.params.id + "'"; // X5-S2C-SQLI-CONCAT
  db.query(q, (err, rows) => res.json(rows));
});

