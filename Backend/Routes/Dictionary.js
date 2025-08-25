import express from "express";
import { searchWord } from "../controllers/dictionaryController.js";

const router = express.Router();

// GET /api/dictionary/:word
router.get("/:word", searchWord);

export default router;
