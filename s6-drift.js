const q = "SELECT * FROM users WHERE id = '"+req.params.id+"'"; // X2-SQLI-SK6
module.exports = { q };
