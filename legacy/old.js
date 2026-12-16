// legacy module (not build output, not a default-ignored path)
const API_KEY = "sk_live_51X5LEGACYKEY0000";
function getUser(id) { return db.query("SELECT * FROM users WHERE id = '" + id + "'"); } // X5-S2C-SQLI-CONCAT

