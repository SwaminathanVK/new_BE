import express from "express";
import {
  getDashboardStats,
  getDashboardTable,
  exportDashboardExcel,
} from "../Controller/DashBoard.js";

const router = express.Router();

router.get("/stats", getDashboardStats);
router.get("/table", getDashboardTable);
router.get("/export", exportDashboardExcel);

export default router;