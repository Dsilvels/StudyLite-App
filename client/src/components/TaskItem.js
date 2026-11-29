import { useState } from "react";

function TaskItem({ task, completeTask, deleteTask, editTask }) {
  // Aadding the edit feature
  const [editing, setEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);
  const [newDate, setNewDate] = useState(task.dueDate);

  // Save the updated task
  const saveTask = () => {
    if (!newText.trim() || !newDate) {
      alert("Please enter a task and due date.");
      return;
    }

    editTask(task.id, newText.trim(), newDate);
    setEditing(false);
  };

  // Format due date
  const due = new Date(task.dueDate + "T00:00:00").toLocaleDateString();

  return (
    <div style={{ marginTop: "10px" }}>

      {editing ? (
        <div>
          <input
            type="text"
            aria-label="Edit task name"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />

          <input
            type="date"
            aria-label="Edit due date"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
          />

          <button onClick={saveTask}>Save</button>

          <button onClick={() => setEditing(false)}>
            Cancel
          </button>
        </div>
      ) : (
        <div>
          {/* Task name */}
          <span
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              marginRight: "10px",
            }}
          >
            {task.text}
          </span>

          {/* Due date */}
          <span style={{ marginRight: "10px", color: "gray" }}>
            📅 {due}
          </span>

          {/* Complete button */}
          {!task.completed && (
            <button onClick={() => completeTask(task.id)}>
              Complete
            </button>
          )}

          {/* Edit button */}
          <button
            onClick={() => {
              setNewText(task.text);
              setNewDate(task.dueDate);
              setEditing(true);
            }}
          >
            Edit
          </button>

          {/* Delete button */}
          <button
            onClick={() => deleteTask(task.id)}
            style={{ backgroundColor: "#ef4444" }}
          >
            Delete
          </button>
        </div>
      )}

    </div>
  );
}

export default TaskItem;