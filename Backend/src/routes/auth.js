import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import rateLimit from "express-rate-limit";
import pool from "../config/db.js";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/jwt.js";
import requireAuth from "../middleware/auth.js";

const router = Router();

const COST = 12; // bcrypt ka cost: jitna zyada, hash banana utna dheema (brute force mushkil)
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Login/register par zyada koshish rokne ke liye: 15 minute mein 30 requests
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many attempts. Please try again later." },
});

// Email na mile tab bhi bcrypt chalta hai, taaki response ke time se pata na chale ki email maujood hai ya nahi
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", COST);

const signToken = (user) =>
  jwt.sign({}, JWT_SECRET, { subject: String(user.id), expiresIn: JWT_EXPIRES_IN });

const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email });

// POST /api/auth/register
router.post("/register", limiter, async (req, res, next) => {
  try {
    const name = String(req.body?.name ?? "").trim();
    const email = String(req.body?.email ?? "").trim().toLowerCase();
    const password = String(req.body?.password ?? "");

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({ message: "Name must be 2 to 100 characters" });
    }
    if (!EMAIL_RE.test(email) || email.length > 255) {
      return res.status(400).json({ message: "Enter a valid email address" });
    }
    // bcrypt sirf pehle 72 bytes padhta hai, isliye upar ki limit
    if (password.length < 8 || Buffer.byteLength(password) > 72) {
      return res.status(400).json({ message: "Password must be 8 to 72 characters" });
    }

    const passwordHash = await bcrypt.hash(password, COST);
    const [result] = await pool.query(
      "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
      [name, email, passwordHash]
    );

    const user = { id: result.insertId, name, email };
    res.status(201).json({ token: signToken(user), user: publicUser(user) });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "An account with this email already exists" });
    }
    next(err);
  }
});

// POST /api/auth/login
router.post("/login", limiter, async (req, res, next) => {
  try {
    const email = String(req.body?.email ?? "").trim().toLowerCase();
    const password = String(req.body?.password ?? "");

    const [rows] = await pool.query(
      "SELECT id, name, email, password_hash FROM users WHERE email = ?",
      [email]
    );
    const user = rows[0];

    const ok = await bcrypt.compare(password, user ? user.password_hash : DUMMY_HASH);
    if (!user || !ok) {
      // Dono case mein same message, taaki pata na chale ki email sahi tha ya password
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({ token: signToken(user), user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me  (login hai ya nahi, aur kaun hai)
router.get("/me", requireAuth, async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT id, name, email FROM users WHERE id = ?", [req.user.id]);
    if (!rows[0]) return res.status(401).json({ message: "User no longer exists" });
    res.json({ user: rows[0] });
  } catch (err) {
    next(err);
  }
});

export default router;