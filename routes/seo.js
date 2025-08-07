import express from "express";
import {analyzeText} from "../controllers/seoController.js"
const router = express.Router();
router.post("/analyze", 
  //add here  the router you wanted
  analyzeText
);

export default router;
``