import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/jwt.js";

// Protected route se pehle lagta hai: token sahi ho to req.user.id set karta hai
export default function requireAuth(req, res, next) {
  const [scheme, token] = (req.headers.authorization || "").split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Authentication required" });
  }
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = { id: Number(payload.sub) };
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
}