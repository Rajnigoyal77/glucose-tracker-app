import {
  getReadingsByUser, countReadingsForDate, findDuplicateSlot,
  createReading, findReadingById, updateReading, deleteReading
} from "../models/readingModel.js";
import { validateReading } from "../utils/readingValidation.js";

export async function getAllReadings(req, res) {
  try {
    const readings = await getReadingsByUser(req.user.id);
    res.json(readings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not load readings." });
  }
}

export async function addReading(req, res) {
  const validationError = validateReading(req.body);
  if (validationError) return res.status(400).json({ message: validationError });

  try {
    const { date, slot, value } = req.body;

    const duplicate = await findDuplicateSlot(req.user.id, date, slot);
    if (duplicate) {
      return res.status(409).json({
        message: `You already have an ${slot} reading for this date.`
      });
    }

    const count = await countReadingsForDate(req.user.id, date);
    if (count >= 4) {
      return res.status(400).json({ message: "You can add only 4 readings per day." });
    }

    const reading = await createReading(req.user.id, date, slot, Number(value));
    res.status(201).json(reading);
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({ message: `You already have an ${req.body.slot} reading for this date.` });
    }
    console.error(error);
    res.status(500).json({ message: "Could not save reading." });
  }
}

export async function editReading(req, res) {
  const validationError = validateReading(req.body);
  if (validationError) return res.status(400).json({ message: validationError });

  try {
    const id = Number(req.params.id);
    const { date, slot, value } = req.body;

    const existing = await findReadingById(req.user.id, id);
    if (!existing) return res.status(404).json({ message: "Reading not found." });

    const duplicate = await findDuplicateSlot(req.user.id, date, slot, id);
    if (duplicate) {
      return res.status(409).json({
        message: `You already have an ${slot} reading for this date.`
      });
    }

    const count = await countReadingsForDate(req.user.id, date, id);
    if (count >= 4) {
      return res.status(400).json({ message: "You can add only 4 readings per day." });
    }

    const updated = await updateReading(req.user.id, id, date, slot, Number(value));
    res.json(updated);
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({ message: `You already have an ${req.body.slot} reading for this date.` });
    }
    console.error(error);
    res.status(500).json({ message: "Could not update reading." });
  }
}

export async function removeReading(req, res) {
  try {
    const deleted = await deleteReading(req.user.id, Number(req.params.id));
    if (!deleted) return res.status(404).json({ message: "Reading not found." });
    res.json({ message: "Reading deleted successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not delete reading." });
  }
}
