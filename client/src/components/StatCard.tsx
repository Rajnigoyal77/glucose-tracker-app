import { Activity, ArrowDown, ArrowUp, Hash } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number | null;
  type: "highest" | "lowest" | "average" | "count";
  suffix?: string;
}

const iconMap = {
  highest: ArrowUp,
  lowest: ArrowDown,
  average: Activity,
  count: Hash
};

export default function StatCard({ title, value, type, suffix = "" }: StatCardProps) {
  const Icon = iconMap[type];

  return (
    <article className="stat-card">
      <div className={`stat-icon ${type}`}><Icon size={18} /></div>
      <p className="stat-title">{title}</p>
      <strong className="stat-value">
        {value === null ? "—" : `${value}${suffix}`}
      </strong>
    </article>
  );
}
