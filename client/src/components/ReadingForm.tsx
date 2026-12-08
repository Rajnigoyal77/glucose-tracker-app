
import type { FormEvent } from "react";
import { Plus, Save, X } from "lucide-react";
import type { ReadingFormData } from "../types";

export const READING_SLOTS = [
  "Morning (fasting)",
  "After breakfast",
  "After lunch",
  "After dinner"
];

// Get today's date in YYYY-MM-DD format
function getTodayDate(): string {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

interface ReadingFormProps {
  form: ReadingFormData;
  setForm: (value: ReadingFormData) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  editingId: number | null;
  onCancel: () => void;
  loading: boolean;
  error: string;
  success: string;
}

export default function ReadingForm({
  form,
  setForm,
  onSubmit,
  editingId,
  onCancel,
  loading,
  error,
  success
}: ReadingFormProps) {

  const maxDate = getTodayDate();

  function handleDateChange(value: string) {
    setForm({
      ...form,
      date: value
    });
  }

  function handleValueChange(value: string) {
    setForm({
      ...form,
      value
    });
  }

  function handleSlotChange(value: string) {
    setForm({
      ...form,
      slot: value
    });
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Check date format: YYYY-MM-DD
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date)) {
      alert("Please select a valid date.");
      return;
    }

    // Check actual calendar date
    const [year, month, day] = form.date.split("-").map(Number);
    const selectedDate = new Date(year, month - 1, day);

    if (
      selectedDate.getFullYear() !== year ||
      selectedDate.getMonth() !== month - 1 ||
      selectedDate.getDate() !== day
    ) {
      alert("Please enter a valid date.");
      return;
    }

    if (form.date > maxDate) {
      alert("Date cannot be in the future.");
      return;
    }

    onSubmit(event);
  }

  return (
    <section className="content-card">

      <div className="card-heading">
        <div>
          <p className="section-kicker">DAILY ENTRY</p>
          <h2>
            {editingId
              ? "Edit glucose reading"
              : "Add a glucose reading"}
          </h2>
        </div>

        <span className="limit-chip">
          Up to 4 readings per day
        </span>
      </div>

      <form
        className="reading-form"
        onSubmit={handleFormSubmit}
      >

        {/* Date Field */}
        <label className="field">
          <span>Date</span>

          <input
            type="date"
            name="date"
            max={maxDate}
            value={form.date || ""}
            onChange={(e) => handleDateChange(e.target.value)}
            required
          />
        </label>

        {/* Time Slot */}
        <label className="field">
          <span>Time slot</span>

          <select
            name="slot"
            value={form.slot}
            onChange={(e) => handleSlotChange(e.target.value)}
            required
          >
            {READING_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </label>

        {/* Glucose Value */}
        <label className="field">
          <span>Glucose value (mg/dl)</span>

          <input
            type="number"
            name="value"
            min="40"
            max="600"
            step="1"
            placeholder="e.g. 105"
            value={form.value}
            onChange={(e) => handleValueChange(e.target.value)}
            required
          />
        </label>

        {/* Buttons */}
        <div className="form-actions">

          <button
            type="submit"
            className="primary-button"
            disabled={loading}
          >
            {editingId
              ? <Save size={16} />
              : <Plus size={16} />
            }

            {loading
              ? "Saving..."
              : editingId
                ? "Update"
                : "Save reading"
            }
          </button>

          {editingId && (
            <button
              type="button"
              className="secondary-button"
              onClick={onCancel}
              disabled={loading}
            >
              <X size={16} />
              Cancel
            </button>
          )}

        </div>
      </form>

      {/* Messages */}
      {error && (
        <p className="form-message error-message">
          {error}
        </p>
      )}

      {success && (
        <p className="form-message success-message">
          {success}
        </p>
      )}

    </section>
  );
}
