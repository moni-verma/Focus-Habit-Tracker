import { useEffect, useState } from "react";

const FocusTimer = ({ onComplete }) => {
  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (running && seconds > 0) {
      timer = setInterval(() => setSeconds(s => s - 1), 1000);
    }
    if (seconds === 0) {
      const sessions = JSON.parse(localStorage.getItem("focusSessions")) || [];
      sessions.push({
        date: new Date().toLocaleDateString(),
        minutes: 25,
      });
      localStorage.setItem("focusSessions", JSON.stringify(sessions));
      onComplete?.();
      setRunning(false);
    }
    return () => clearInterval(timer);
  }, [running, seconds]);

  return (
    <div className="card focus-card">
      <h3>Focus Session</h3>
      <div className="timer">
        {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
      </div>
      <div className="btn-row">
        <button onClick={() => setRunning(true)}>Start</button>
        <button onClick={() => setRunning(false)}>Pause</button>
        <button onClick={() => setSeconds(1500)}>Reset</button>
      </div>
    </div>
  );
};

export default FocusTimer;

