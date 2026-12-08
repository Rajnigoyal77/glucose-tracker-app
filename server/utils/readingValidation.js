
export const READING_SLOTS = [
  "Morning (fasting)",
  "After breakfast",
  "After lunch",
  "After dinner"
];

export function validateReading({ date, slot, value }) {

  // 1. Validate glucose value
  if (value === undefined || value === null || value === "") {
    return "Please enter a glucose value.";
  }

  const numericValue = Number(value);

  if (
    !Number.isInteger(numericValue) ||
    numericValue < 40 ||
    numericValue > 600
  ) {
    return "Value must be between 40 and 600 mg/dl.";
  }

  // 2. Validate date format
  if (
    !date ||
    typeof date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date)
  ) {
    return "Please enter a valid date.";
  }

  // 3. Validate actual calendar date (UTC-safe)
  const [year, month, day] = date.split("-").map(Number);

  const parsed = new Date(Date.UTC(year, month - 1, day));

  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    return "Please enter a valid date.";
  }

  // 4. Prevent future dates
  const now = new Date();

  const today =
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  if (date > today) {
    return "Date cannot be in the future.";
  }

  // 5. Validate time slot
  if (!READING_SLOTS.includes(slot)) {
    return "Please select a valid time slot.";
  }

  return null;
}
