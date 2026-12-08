import { useEffect, useState, type FormEvent } from "react";
import { CalendarDays } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import ReadingForm, { READING_SLOTS } from "../components/ReadingForm";
import ReadingTable from "../components/ReadingTable";
import API from "../services/api";
import type { Reading, ReadingFormData, Reports } from "../types";

function getToday(): string {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function getEmptyForm(): ReadingFormData {
  return { date: getToday(), slot: READING_SLOTS[0], value: "" };
}

export default function Dashboard() {
  const [allReadings, setAllReadings] = useState<Reading[]>([]);
  const [reports, setReports] = useState<Reports | null>(null);
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [form, setForm] = useState<ReadingFormData>(getEmptyForm());
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadData() {
    try {
      const [readingsResponse, reportsResponse] = await Promise.all([
        API.get<Reading[]>("/readings"),
        API.get<Reports>("/reports", { params: { date: selectedDate } })
      ]);
      setAllReadings(readingsResponse.data);
      setReports(reportsResponse.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Could not load your readings.");
    }
  }

  useEffect(() => {
    loadData();
  }, [selectedDate]);

  function cancelEdit() {
    setForm(getEmptyForm());
    setEditingId(null);
    setError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.value) {
      setError("Please enter a glucose value.");
      return;
    }

    const value = Number(form.value);
    if (!Number.isInteger(value) || value < 40 || value > 600) {
      setError("Value must be between 40 and 600 mg/dl.");
      return;
    }
    if (form.date > getToday()) {
      setError("Date cannot be in the future.");
      return;
    }

    setLoading(true);
    try {
      const payload = { ...form, value };
      if (editingId) {
        await API.put(`/readings/${editingId}`, payload);
        setSuccess("Reading updated successfully.");
      } else {
        await API.post("/readings", payload);
        setSuccess("Reading saved successfully.");
      }
      setForm(getEmptyForm());
      setEditingId(null);
      await loadData();
    } catch (err: any) {
      setError(err.response?.data?.message || "Could not save reading.");
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(reading: Reading) {
    setForm({
      date: String(reading.date).slice(0, 10),
      slot: reading.slot,
      value: String(reading.value)
    });
    setEditingId(reading.id);
    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm("Are you sure you want to delete this reading?");
    if (!confirmed) return;

    try {
      await API.delete(`/readings/${id}`);
      setSuccess("Reading deleted successfully.");
      await loadData();
    } catch (err: any) {
      setError(err.response?.data?.message || "Could not delete reading.");
    }
  }

  const daily = reports?.daily;
  const selectedDateReadings = allReadings.filter(
    reading => String(reading.date).slice(0, 10) === selectedDate
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main" id="dashboard">
        <Header />

        <div className="dashboard-content">
          <ReadingForm
            form={form}
            setForm={setForm}
            onSubmit={handleSubmit}
            editingId={editingId}
            onCancel={cancelEdit}
            loading={loading}
            error={error}
            success={success}
          />

          <section className="report-section">
            <div className="section-title-row">
              <div>
                <p className="section-kicker">YOUR OVERVIEW</p>
                <h2>Glucose reports</h2>
              </div>
              <label className="date-filter">
                <CalendarDays size={16} />
                <input type="date" max={getToday()} value={selectedDate}
                  onChange={e => setSelectedDate(e.target.value)} />
              </label>
            </div>

            <div className="report-block">
              <div className="report-heading">
                <h3>Daily report</h3>
                <span>{selectedDate}</span>
              </div>
              <div className="stats-grid">
                <StatCard title="Highest" value={daily?.highest ?? null} type="highest" suffix=" mg/dl" />
                <StatCard title="Lowest" value={daily?.lowest ?? null} type="lowest" suffix=" mg/dl" />
                <StatCard title="Average" value={daily?.average ?? null} type="average" suffix=" mg/dl" />
                <StatCard title="Readings" value={daily?.count ?? 0} type="count" />
              </div>
            </div>

            <div className="period-grid">
              <div className="period-card">
                <div className="report-heading"><h3>Month-to-date</h3></div>
                <p className="period-range">{reports?.monthToDate.startDate} – {reports?.monthToDate.endDate}</p>
                <div className="period-values">
                  <span>Highest <b>{reports?.monthToDate.highest ?? "—"}</b></span>
                  <span>Lowest <b>{reports?.monthToDate.lowest ?? "—"}</b></span>
                  <span>Average <b>{reports?.monthToDate.average ?? "—"}</b></span>
                  <span>Readings <b>{reports?.monthToDate.count ?? 0}</b></span>
                </div>
              </div>
              <div className="period-card">
                <div className="report-heading"><h3>Previous month</h3></div>
                <p className="period-range">{reports?.monthly.startDate} – {reports?.monthly.endDate}</p>
                <div className="period-values">
                  <span>Highest <b>{reports?.monthly.highest ?? "—"}</b></span>
                  <span>Lowest <b>{reports?.monthly.lowest ?? "—"}</b></span>
                  <span>Average <b>{reports?.monthly.average ?? "—"}</b></span>
                  <span>Readings <b>{reports?.monthly.count ?? 0}</b></span>
                </div>
              </div>
            </div>
          </section>

          <section className="content-card readings-section" id="readings">
            <div className="card-heading">
              <div>
                <p className="section-kicker">DAILY DETAILS</p>
                <h2>Readings for {selectedDate}</h2>
              </div>
              <span className="count-chip">{selectedDateReadings.length} readings</span>
            </div>
            <ReadingTable
              readings={daily?.readings || []}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </section>

          <footer className="app-footer">
            Made with care · Sweety Blood Glucose Tracker
            <span>This app is for tracking only, not medical advice.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
