
import { useState } from "react";

function TaskInput({ addTask }) {
  const [input, setInput] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  // AI assisted with input validation and error messages
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!input.trim()) {
      setError("Please enter an assignment name.");
      return;
    }

    if (!dueDate) {
      setError("Please select a due date.");
      return;
    }

    addTask(input.trim(), dueDate);

    // Clear the form after adding an assignment
    setInput("");
    setDueDate("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "10px" }}>
      <input
        type="text"
        placeholder="Enter a task..."
        aria-label="Assignment name"
        value={input}
        maxLength={100}
        onChange={(e) => setInput(e.target.value)}
      />

      <input
        type="date"
        aria-label="Due date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button type="submit">Add Task</button>

      {error && (
        <p role="alert" style={{ color: "red" }}>
          {error}
        </p>
      )}
    </form>
  );
}

export default TaskInput;
