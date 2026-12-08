import { Bell, CalendarDays } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user } = useAuth();
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });

  return (
    <header className="top-header">
      <div>
        <p className="header-kicker">YOUR HEALTH JOURNAL</p>
        <h1>Good day, {user?.name || "there"} 👋</h1>
        <p className="header-subtitle">Small steps today make a healthier tomorrow.</p>
      </div>
      <div className="header-right">
        <div className="today-chip"><CalendarDays size={16} /> {today}</div>
        <div className="notification-icon"><Bell size={18} /></div>
        <div className="avatar">{(user?.name || "U").charAt(0).toUpperCase()}</div>
      </div>
    </header>
  );
}
