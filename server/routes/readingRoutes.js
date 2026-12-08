import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  getAllReadings, addReading, editReading, removeReading
} from "../controllers/readingController.js";

const router = express.Router();
router.use(protect);
router.get("/", getAllReadings);
router.post("/", addReading);
router.put("/:id", editReading);
router.delete("/:id", removeReading);

export default router;
