import "dotenv/config";
import app from "./src/app.js";
import pool from "./src/config/db.js";

const port = process.env.PORT || 5000;

try {
  await pool.query("SELECT 1"); // startup par hi database check
  console.log("MySQL connected");
} catch (err) {
  console.error("MySQL connection failed:", err.message);
  process.exit(1);
}

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));