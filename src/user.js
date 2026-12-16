const express = require("express");
const db = require("./db");
const app = express();
app.get("/user/:id", (req, res) => {
  const q = "SELECT * FROM users WHERE id = '" + req.params.id + "'"; // X5-S4-SQLI-CONCAT
  db.query(q, (err, rows) => res.json(rows));
});
app.listen(3000);

