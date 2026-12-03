import { Router } from "express";
import pool from "../config/db.js";

const router = Router();

// Database ki row ko wahi shape dete hain jo frontend pehle se use karta hai
const toScholarship = (r) => ({
  id: r.id,
  name: r.name,
  country: r.country,
  code: r.country_code.toLowerCase(),
  funding: r.funding_type,
  deadline: r.deadline,
  levels: r.levels ? r.levels.split(",") : [],
});

const baseQuery = `
  SELECT s.id, s.name, s.country, s.country_code, s.funding_type, s.deadline,
         GROUP_CONCAT(l.level ORDER BY l.level) AS levels
  FROM scholarships s
  LEFT JOIN scholarship_levels l ON l.scholarship_id = s.id
`;

// GET /api/scholarships
router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query(`${baseQuery} GROUP BY s.id ORDER BY s.deadline`);
    res.json(rows.map(toScholarship));
  } catch (err) {
    next(err);
  }
});

// GET /api/scholarships/:id
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({ message: "Invalid id" });
    }
    // ? placeholder: SQL injection se bachata hai, kabhi string jodke query mat banao
    const [rows] = await pool.query(`${baseQuery} WHERE s.id = ? GROUP BY s.id`, [id]);
    if (rows.length === 0) return res.status(404).json({ message: "Scholarship not found" });
    res.json(toScholarship(rows[0]));
  } catch (err) {
    next(err);
  }
});

// GET /api/scholarships/:id/details
router.get("/:id/details", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({ message: "Invalid id" });
    }

    const [[sch]] = await pool.query("SELECT about FROM scholarships WHERE id = ?", [id]);
    if (!sch) return res.status(404).json({ message: "Scholarship not found" });

    const [items] = await pool.query(
      "SELECT section, text FROM scholarship_items WHERE scholarship_id = ? ORDER BY position",
      [id]
    );
    const [faqs] = await pool.query(
      "SELECT question AS q, answer AS a FROM scholarship_faqs WHERE scholarship_id = ? ORDER BY id",
      [id]
    );

    const pick = (section) => items.filter((i) => i.section === section).map((i) => i.text);

    res.json({
      about: sch.about,
      eligibility: pick("eligibility"),
      benefits: pick("benefit"),
      howToApply: pick("how_to_apply"),
      faqs,
    });
  } catch (err) {
    next(err);
  }
});

export default router;