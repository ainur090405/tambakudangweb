
// const mysql = require("mysql2");

// const db = mysql.createConnection({
//   host: "31.97.109.174",
//   user: "tambak",
//   password: "tambak123",
//   database: "tambak_db"
// });

// db.connect((err) => {
//   if (err) throw err;
//   console.log("✅ Database connected!");
// });

// module.exports = db;



const mysql = require("mysql2/promise");

// gunakan pool, bukan single connection
const db = mysql.createPool({
  host: process.env.DB_HOST || "31.97.109.174",
  user: process.env.DB_USER || "tambak",
  password: process.env.DB_PASS || "tambak123",
  database: process.env.DB_NAME || "tambak_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 10000, // 10 detik timeout
});

module.exports = db;

