import express from "express";
import cors from "cors";
import { generatePlan } from "./planner.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "travel-planner-api", mode: "demo" });
});

app.post("/api/plan", (req, res) => {
  try {
    const { destination, startDate, endDate, budget, interests, groupType, pace } = req.body ?? {};
    if (!destination || typeof destination !== "string" || destination.trim().length < 2) {
      return res.status(400).json({ error: "Please enter a destination with at least 2 characters." });
    }
    const amount = Number(budget);
    if (!Number.isFinite(amount) || amount < 1000 || amount > 100000000) {
      return res.status(400).json({ error: "Budget must be between ₹1,000 and ₹10,00,00,000." });
    }
    if (!startDate || !endDate || Number.isNaN(Date.parse(startDate)) || Number.isNaN(Date.parse(endDate))) {
      return res.status(400).json({ error: "Please choose valid start and end dates." });
    }
    if (new Date(endDate) < new Date(startDate)) {
      return res.status(400).json({ error: "End date must be on or after the start date." });
    }
    const plan = generatePlan({
      destination: destination.trim().slice(0, 100),
      startDate,
      endDate,
      budget: amount,
      interests: Array.isArray(interests) ? interests.slice(0, 8) : [],
      groupType: typeof groupType === "string" ? groupType : "Friends",
      pace: typeof pace === "string" ? pace : "Balanced"
    });
    return res.json(plan);
  } catch (error) {
    console.error("Plan generation failed:", error);
    return res.status(500).json({ error: "Could not generate your plan. Please try again." });
  }
});

app.use((err, _req, res, _next) => {
  if (err instanceof SyntaxError) return res.status(400).json({ error: "Invalid JSON request body." });
  return res.status(500).json({ error: "Unexpected server error." });
});

app.listen(PORT, () => console.log(`Travel Planner API running at http://localhost:${PORT}`));
