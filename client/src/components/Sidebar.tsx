import { Activity, LayoutDashboard, LogOut, HeartPulse } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="sidebar">
      <div className="side-brand">
        <div className="brand-icon"><HeartPulse size={22} /></div>
        <span>Sweety</span>
      </div>

      <p className="side-label">MENU</p>
      <a className="side-link active" href="#dashboard">
        <LayoutDashboard size={18} /> Dashboard
      </a>
      <a className="side-link" href="#readings">
        <Activity size={18} /> My readings
      </a>

      <div className="sidebar-bottom">
        <button className="side-link logout-link" onClick={logout}>
          <LogOut size={18} /> Log out
        </button>
        <p className="sidebar-note">Your wellness companion</p>
      </div>
    </aside>
  );
}
