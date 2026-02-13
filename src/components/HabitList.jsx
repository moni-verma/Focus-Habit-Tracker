import { useState, useEffect } from "react";

const HabitList = () => {
  const [habits, setHabits] = useState([]);
  const [newHabit, setNewHabit] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("habits")) || [];
    setHabits(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = () => {
    if (!newHabit) return;
    setHabits([...habits, { name: newHabit, done: false }]);
    setNewHabit("");
  };

  const toggleHabit = (i) => {
    const updated = [...habits];
    updated[i].done = !updated[i].done;
    setHabits(updated);
  };

  return (
    <div className="card">
      <h3>Habits</h3>
      <input value={newHabit} onChange={(e) => setNewHabit(e.target.value)} />
      <button onClick={addHabit}>Add</button>

      {habits.map((h, i) => (
        <div key={i}>
          <input type="checkbox" checked={h.done} onChange={() => toggleHabit(i)} />
          <span style={{ textDecoration: h.done ? "line-through" : "none" }}>
            {h.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default HabitList;
