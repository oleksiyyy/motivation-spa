import { useEffect, useState } from "react";
import "./App.css";

function getToday() {
  return new Date().toISOString().split("T")[0];
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [streak, setStreak] = useState(0);
  const [lastCompleted, setLastCompleted] = useState(null);
  const [completedToday, setCompletedToday] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const today = getToday();

  const quotes = [
    "Stay hungry, stay foolish. — Steve Jobs",
    "Turn your wounds into wisdom. — Oprah Winfrey",
    "Believe you can and you're halfway there.",
    "Success is built on daily habits.",
    "Discipline beats motivation.",
    "Small steps every day.",
    "You become what you repeat.",
    "Consistency creates confidence.",
    "Focus on progress, not perfection.",
    "Push yourself, because no one else will."
  ];

  const quoteOfDay = quotes[new Date().getDate() % quotes.length];

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [
      "Пройти 5000 кроків",
      "Прочитати 10 сторінок",
      "Зробити 20 віджимань"
    ];

    setTasks(savedTasks);
    setStreak(Number(localStorage.getItem("streak")) || 0);

    const savedLast = localStorage.getItem("lastCompleted");
    setLastCompleted(savedLast);

    if (savedLast === today) {
      setCompletedToday(true);
    }

    const savedTheme = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedTheme);
  }, [today]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const completeTask = () => {
    if (completedToday) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split("T")[0];

    let newStreak = 1;

    if (lastCompleted === yesterdayStr) {
      newStreak = streak + 1;
    }

    setStreak(newStreak);
    localStorage.setItem("streak", newStreak);
    localStorage.setItem("lastCompleted", today);
    setLastCompleted(today);
    setCompletedToday(true);
  };

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, newTask]);
    setNewTask("");
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };

  const resetAll = () => {
    localStorage.clear();
    window.location.reload();
  };

  const level =
    streak >= 30 ? "🏆 Legend" :
    streak >= 14 ? "🚀 Pro" :
    "🌱 Beginner";

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="container">
        <h1>🔥 Motivation App</h1>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀ Світла тема" : "🌙 Темна тема"}
        </button>

        <h2>Завдання</h2>

        <div className="task-input">
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Нове завдання..."
          />
          <button onClick={addTask}>➕</button>
        </div>

        <ul>
          {tasks.map((task, index) => (
            <li key={index}>
              {task}
              <button onClick={() => deleteTask(index)}>🗑</button>
            </li>
          ))}
        </ul>

        <button
          onClick={completeTask}
          disabled={completedToday}
          className="complete"
        >
          {completedToday ? "✅ Виконано сьогодні" : "Виконати завдання дня"}
        </button>

        <div className="stats">
          <p>🔥 Серія: {streak} днів</p>
          <p>🏅 Рівень: {level}</p>
          <p>📅 Останнє виконання: {lastCompleted || "—"}</p>
        </div>

        <div className="quote">💬 {quoteOfDay}</div>

        <button className="reset" onClick={resetAll}>
          🔁 Reset
        </button>
      </div>
    </div>
  );
}

export default App;