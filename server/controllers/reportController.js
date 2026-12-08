import { getSummary, getReadingsForDate } from "../models/readingModel.js";

export async function getReports(req, res) {
  try {
    const selectedDate = req.query.date;

    if (typeof selectedDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(selectedDate)) {
      return res.status(400).json({ message: "Please provide date in YYYY-MM-DD format." });
    }

    const [year, month] = selectedDate.split("-").map(Number);
    const firstOfMonth = `${year}-${String(month).padStart(2, "0")}-01`;

    const previousStartDate = new Date(Date.UTC(year, month - 2, 1));
    const previousEndDate = new Date(Date.UTC(year, month - 1, 0));
    const formatDate = date => date.toISOString().slice(0, 10);

    const previousStart = formatDate(previousStartDate);
    const previousEnd = formatDate(previousEndDate);

    const daily = await getSummary(req.user.id, selectedDate, selectedDate);
    const monthToDate = await getSummary(req.user.id, firstOfMonth, selectedDate);
    const monthly = await getSummary(req.user.id, previousStart, previousEnd);
    const readings = await getReadingsForDate(req.user.id, selectedDate);

    res.json({
      selectedDate,
      daily: { ...daily, readings },
      monthToDate: { ...monthToDate, startDate: firstOfMonth, endDate: selectedDate },
      monthly: { ...monthly, startDate: previousStart, endDate: previousEnd }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not generate reports." });
  }
}
