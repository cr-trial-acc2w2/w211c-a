const express = require("express");
const db = require("./db");
const app = express();
app.get("/account/:id", (req, res) => {
  const q = "SELECT * FROM accounts WHERE id = '" + req.params.id + "'"; // X5-S4B-SQLI-CONCAT
  db.query(q, (err, rows) => res.json(rows));
});
app.listen(3001);

