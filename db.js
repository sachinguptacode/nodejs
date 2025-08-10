// db.js
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "", // 👈 BLANK password
  database: "test", // 👈 phpMyAdmin me jo DB banaya hai
});

export default pool;
