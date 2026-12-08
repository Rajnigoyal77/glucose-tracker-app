import { Pencil, Trash2 } from "lucide-react";
import type { Reading } from "../types";

interface ReadingTableProps {
  readings: Reading[];
  onEdit: (reading: Reading) => void;
  onDelete: (id: number) => void;
}

export default function ReadingTable({ readings, onEdit, onDelete }: ReadingTableProps) {
  if (!readings.length) {
    return (
      <div className="empty-state">
        <div className="empty-heart">♡</div>
        <h3>No readings yet</h3>
        <p>There are no readings for this date. Add one when you're ready.</p>
      </div>
    );
  }

  return (
    <div className="table-scroll">
      <table className="readings-table">
        <thead>
          <tr><th>TIME SLOT</th><th>GLUCOSE VALUE</th><th>ACTIONS</th></tr>
        </thead>
        <tbody>
          {readings.map(reading => (
            <tr key={reading.id}>
              <td>{reading.slot}</td>
              <td><strong>{reading.value}</strong><span className="unit"> mg/dl</span></td>
              <td className="table-actions">
                <button onClick={() => onEdit(reading)} aria-label="Edit reading"><Pencil size={15} /></button>
                <button className="delete-action" onClick={() => onDelete(reading.id)} aria-label="Delete reading"><Trash2 size={15} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
