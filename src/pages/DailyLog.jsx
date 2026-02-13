import { useState } from "react";

const DailyLog = () => {
  const [note, setNote] = useState("");

  const saveLog = () => {
    const logs = JSON.parse(localStorage.getItem("logs")) || [];
    logs.push({ date: new Date().toLocaleDateString(), note });
    localStorage.setItem("logs", JSON.stringify(logs));
    setNote("");
    alert("Saved!");
  };

  return (
    <div className="page">
      <h2>Daily Log</h2>
      <textarea value={note} onChange={(e) => setNote(e.target.value)} />
      <button onClick={saveLog}>Save Log</button>
    </div>
  );
};

export default DailyLog;
