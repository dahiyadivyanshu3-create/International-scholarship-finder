import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import scholarshipRoutes from "./routes/scholarships.js";
import authRoutes from "./routes/auth.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN })); // sirf apni frontend ko allow
app.use(express.json({ limit: "10kb" })); // bahut bada body reject

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/scholarships", scholarshipRoutes);
app.use("/api/auth", authRoutes);

// Unknown URL
app.use((req, res) => res.status(404).json({ message: "Not found" }));

// Central error handler: asli error server ke log mein, user ko sirf saaf message
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
});

export default app;