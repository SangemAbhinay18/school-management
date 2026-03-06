const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./schools.db", (err) => {
  if (err) {
    console.error("DB Error:", err);
  } else {
    console.log("Connected to SQLite database");
  }
});

db.run(`
CREATE TABLE IF NOT EXISTS schools (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  latitude REAL NOT NULL,
  longitude REAL NOT NULL
)
`);

module.exports = db;