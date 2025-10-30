const mysql = require("mysql2/promise");

(async () => {
  try {
    const conn = await mysql.createConnection({
      host: "31.97.109.174",
      user: "tambak",
      password: "tambak123",
      database: "tambak_db",
    });
    console.log("✅ DB Connected!");
    const [rows] = await conn.query("SELECT NOW() AS waktu");
    console.log(rows);
    await conn.end();
  } catch (err) {
    console.error("❌ DB Connection Failed:", err.message);
  }
})();
