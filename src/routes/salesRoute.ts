import express from "express";
import {addSales, getLeaderboard} from "../controllers/salesController.js";
const router=express.Router()
router.post("/",addSales);
router.get("/leaderboard",getLeaderboard);

export default router;