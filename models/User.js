const pool = require("../config/db");

module.exports = {
  findByUsername: async (username, callback) => {
    try {
      const [rows] = await pool.query("SELECT * FROM users WHERE username = ?", [username]);
      callback(null, rows);
    } catch (err) {
      console.error("DB error:", err);
      callback(err, null);
    }
  },

  create: async (username, password, callback) => {
    try {
      const [result] = await pool.query("INSERT INTO users (username, password) VALUES (?, ?)", [username, password]);
      callback(null, result);
    } catch (err) {
      console.error("DB error:", err);
      callback(err, null);
    }
  }
};

