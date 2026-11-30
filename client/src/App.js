
import "./App.css";
import { useState, useEffect } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import CheckIn from "./components/CheckIn";
import Stats from "./components/Stats";
import Badges from "./components/Badges";
import Flashcards from "./components/Flashcards";

// AI assisted with loading saved information safely
function loadSaved(key, fallback, isValid) {
  try {
    const saved = localStorage.getItem(key);

    if (saved === null) return fallback;

    const value = JSON.parse(saved);
    return isValid(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

// Check if an ID is valid
function validId(id) {
  return typeof id === "string" || typeof id === "number";
}

// Check saved assignments
function validTasks(value) {
  return Array.isArray(value) && value.every((task) =>
    task &&
    validId(task.id) &&
    typeof task.text === "string" &&
    typeof task.dueDate === "string" &&
    !Number.isNaN(Date.parse(task.dueDate)) &&
    typeof task.completed === "boolean"
  );
}

// Check saved flashcards
function validCards(value) {
  return Array.isArray(value) && value.every((card) =>
    card &&
    validId(card.id) &&
    typeof card.question === "string" &&
    typeof card.answer === "string"
  );
}

// Check saved points and streaks
function validNumber(value) {
  return Number.isFinite(value) && value >= 0;
}

function App() {
  const [tasks, setTasks] = useState(() => {
    return loadSaved("tasks", [], validTasks);
  });

  const [points, setPoints] = useState(() => {
    return loadSaved("points", 0, validNumber);
  });

  const [streak, setStreak] = useState(() => {
    return loadSaved("streak", 0, validNumber);
  });

  const [lastCheckIn, setLastCheckIn] = useState(() => {
    return localStorage.getItem("lastCheckIn") || "";
  });

  const [cards, setCards] = useState(() => {
    return loadSaved("cards", [], validCards);
  });

  const [tasksCompletedToday, setTasksCompletedToday] = useState(0);
  const [cardsStudiedToday, setCardsStudiedToday] = useState(0);
  const [goalCompleted, setGoalCompleted] = useState(false);

  const [activeView, setActiveView] = useState("tasks");

  // AI assisted with the search feature
  const [search, setSearch] = useState("");

  // AI assisted with the filter feature
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("points", JSON.stringify(points));
  }, [points]);

  useEffect(() => {
    localStorage.setItem("streak", JSON.stringify(streak));
  }, [streak]);

  useEffect(() => {
    localStorage.setItem("lastCheckIn", lastCheckIn);
  }, [lastCheckIn]);

  useEffect(() => {
    localStorage.setItem("cards", JSON.stringify(cards));
  }, [cards]);

  useEffect(() => {
    if (points > 0 && points % 50 === 0) {
      alert("🎉 LEVEL UP!");
    }
  }, [points]);

  // ======================
  // LOGIN
  // ======================

  const [user, setUser] = useState(() => {
    return localStorage.getItem("user") || "";
  });

  // Log the user in
  const handleLogin = (name) => {
    name = name.trim();

    if (!name) return;

    localStorage.setItem("user", name);
    setUser(name);
  };

  // ======================
  // TASKS
  // ======================

  const addTask = (text, dueDate) => {
    const newTask = {
      id: Date.now() + "-" + Math.random(),
      text,
      dueDate,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
  };

  const completeTask = (id) => {
    let completedNow = false;

    const updatedTasks = tasks.map((task) => {
      if (task.id === id && !task.completed) {
        completedNow = true;
        return { ...task, completed: true };
      }

      return task;
    });

    setTasks(updatedTasks);

    if (completedNow) {
      setPoints((prev) => prev + 10);
      setTasksCompletedToday((prev) => prev + 1);
      alert("✅ +10 XP Task completed!");
    }
  };

  const deleteTask = (id) => {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );
  };

  // AI assisted with editing tasks
  const editTask = (id, text, dueDate) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          return { ...task, text, dueDate };
        }

        return task;
      })
    );
  };

  // Sort tasks by due date
  const sortedTasks = [...tasks].sort((a, b) => {
    return new Date(a.dueDate) - new Date(b.dueDate);
  });

  // AI assisted with searching tasks
  const searchedTasks = sortedTasks.filter((task) => {
    return task.text.toLowerCase().includes(
      search.trim().toLowerCase()
    );
  });

  // AI assisted with filtering tasks
  const filteredTasks = searchedTasks.filter((task) => {
    if (filter === "completed") {
      return task.completed;
    }

    if (filter === "incomplete") {
      return !task.completed;
    }

    return true;
  });

  // ======================
  // FLASHCARDS
  // ======================

  const addCard = (question, answer) => {
    const newCard = {
      id: Date.now() + "-" + Math.random(),
      question,
      answer,
    };

    setCards((prev) => [...prev, newCard]);
  };

  const deleteCard = (id) => {
    setCards((prev) =>
      prev.filter((card) => card.id !== id)
    );
  };

  const addPoints = (amount) => {
    setPoints((prev) => prev + amount);
    setCardsStudiedToday((prev) => prev + 1);
    alert(`📚 +${amount} XP`);
  };

  // ======================
  // DAILY GOALS
  // ======================

  useEffect(() => {
    if (
      tasksCompletedToday >= 3 &&
      cardsStudiedToday >= 5 &&
      !goalCompleted
    ) {
      setPoints((prev) => prev + 20);
      setGoalCompleted(true);
      alert("🎉 Daily Goal Completed!");
    }
  }, [tasksCompletedToday, cardsStudiedToday, goalCompleted]);

  // ======================
  // CHECK-IN
  // ======================

  const handleCheckIn = () => {
    const today = new Date().toDateString();

    // Prevent checking in twice on the same day
    if (lastCheckIn === today) return;

    setPoints((prev) => prev + 5);
    alert("🔥 +5 XP Check-in!");

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();

    if (!lastCheckIn) {
      setStreak(1);
    } else if (lastCheckIn === yesterdayStr) {
      setStreak((prev) => prev + 1);
    } else {
      setStreak(1);
    }

    // Reset daily goals
    setTasksCompletedToday(0);
    setCardsStudiedToday(0);
    setGoalCompleted(false);

    setLastCheckIn(today);
  };

  const level = Math.floor(points / 50) + 1;
  const progress = ((points % 50) / 50) * 100;

  // Show login screen
  if (!user) {
    return (
      <div className="container">
        <h1 className="logo">✨ StudyLite</h1>

        <p>Welcome, {user} 👋</p>

        <h3>Login</h3>

        <input
          placeholder="Enter your name"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleLogin(e.target.value);
            }
          }}
        />

        <p>Press Enter to continue</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="logo">✨ StudyLite</h1>

      {/* Logout button */}
      <button
        onClick={() => {
          localStorage.removeItem("user");
          setUser("");
          setSearch("");
          setFilter("all");
        }}
      >
        Logout
      </button>

      <div className="card">
        <Stats points={points} streak={streak} level={level} />

        <div style={{ marginTop: "10px" }}>
          <div style={{ height: "10px", background: "#ddd" }}>
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background: "linear-gradient(to right, #a78bfa, #7c3aed)",
              }}
            />
          </div>

          <p>{Math.floor(progress)}% to next level</p>
        </div>
      </div>

      <CheckIn
        handleCheckIn={handleCheckIn}
        lastCheckIn={lastCheckIn}
      />

      <div className="card">
        <h3>Daily Goals</h3>
        <p>Tasks: {tasksCompletedToday}/3</p>
        <p>Flashcards: {cardsStudiedToday}/5</p>
      </div>

      <div className="nav-buttons">
        <button onClick={() => setActiveView("tasks")}>
          Tasks
        </button>

        <button onClick={() => setActiveView("flashcards")}>
          Flashcards
        </button>
      </div>

      {activeView === "tasks" && (
        <div className="card">
          <TaskInput addTask={addTask} />

          {/* Search bar */}
          <div style={{ marginTop: "15px" }}>
            <input
              type="text"
              placeholder="Search assignments..."
              aria-label="Search assignments"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button onClick={() => setSearch("")}>
              Clear Search
            </button>
          </div>

          {/* Filter assignments */}
          <div style={{ marginTop: "15px" }}>
            <label htmlFor="taskFilter">
              Filter assignments:{" "}
            </label>

            <select
              id="taskFilter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              style={{
                padding: "8px",
                borderRadius: "5px",
              }}
            >
              <option value="all">All Assignments</option>
              <option value="completed">Completed</option>
              <option value="incomplete">Incomplete</option>
            </select>
          </div>

          {/* Show message if no assignments match */}
          {(search.trim() || filter !== "all") &&
          filteredTasks.length === 0 ? (
            <p>No matching assignments found.</p>
          ) : (
            <TaskList
              tasks={filteredTasks}
              completeTask={completeTask}
              deleteTask={deleteTask}
              editTask={editTask}
            />
          )}
        </div>
      )}

      {activeView === "flashcards" && (
        <Flashcards
          cards={cards}
          addCard={addCard}
          deleteCard={deleteCard}
          addPoints={addPoints}
        />
      )}

      <Badges points={points} streak={streak} />
    </div>
  );
}

export default App;
