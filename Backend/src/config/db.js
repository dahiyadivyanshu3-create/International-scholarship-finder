import "dotenv/config";
import mysql from "mysql2/promise";

// Pool: har request ke liye naya connection nahi banta, purane reuse hote hain (fast)
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: true, // DATE column "2026-12-20" string ki tarah aaye, JS Date object nahi
});

export default pool;