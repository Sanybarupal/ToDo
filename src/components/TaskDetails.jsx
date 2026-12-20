
import { useState, useEffect } from "react";
import {
  X,
  Star,
  CalendarDays,
  Bell,
  Trash2,
  FileText,
  CheckCircle2
} from "lucide-react";

import "./taskdetails.css";

function TaskDetails({ task, onClose, onUpdate, onDelete }) {
  const [title, setTitle] = useState(task?.title || "");
  const [notes, setNotes] = useState(task?.notes || "");
  const [dueDate, setDueDate] = useState(task?.dueDate || "");
  const [reminder, setReminder] = useState(task?.reminder || "");
  const [important, setImportant] = useState(
    task?.important || false
  );

  useEffect(() => {
    setTitle(task?.title || "");
    setNotes(task?.notes || "");
    setDueDate(task?.dueDate || "");
    setReminder(task?.reminder || "");
    setImportant(task?.important || false);
  }, [task]);

  if (!task) return null;

  const saveChanges = (updates) => {
    onUpdate?.(task.id, updates);
  };

  return (
    <aside className="task-details">

      {/* Header */}
      <div className="details-header">
        <span>Task Details</span>

        <button
          className="details-close"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={20} />
        </button>
      </div>

      {/* Task Title */}
      <div className="details-task-title">

        <CheckCircle2 size={20} color="#2563eb" />

        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            saveChanges({ title: e.target.value });
          }}
          placeholder="Task title"
        />

        <button
          className={`important-btn ${important ? "active" : ""}`}
          onClick={() => {
            const value = !important;
            setImportant(value);
            saveChanges({ important: value });
          }}
          title="Mark as important"
        >
          <Star size={20} fill={important ? "currentColor" : "none"} />
        </button>

      </div>

      {/* Due Date */}
      <div className="details-section">

        <div className="details-label">
          <CalendarDays size={18} />
          <span>Due Date</span>
        </div>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => {
            setDueDate(e.target.value);
            saveChanges({ dueDate: e.target.value });
          }}
        />

      </div>

      {/* Reminder */}
      <div className="details-section">

        <div className="details-label">
          <Bell size={18} />
          <span>Reminder</span>
        </div>

        <input
          type="datetime-local"
          value={reminder}
          onChange={(e) => {
            setReminder(e.target.value);
            saveChanges({ reminder: e.target.value });
          }}
        />

      </div>

      {/* Notes */}
      <div className="details-section notes-section">

        <div className="details-label">
          <FileText size={18} />
          <span>Notes</span>
        </div>

        <textarea
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value);
            saveChanges({ notes: e.target.value });
          }}
          placeholder="Add notes..."
          rows={5}
        />

      </div>

      {/* Footer */}
      <div className="details-footer">

        <button
          className="details-delete"
          onClick={() => onDelete?.(task.id)}
        >
          <Trash2 size={17} />
          Delete Task
        </button>

      </div>

    </aside>
  );
}

export default TaskDetails;
