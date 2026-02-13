import { useEffect, useMemo, useState } from "react";

const StatCard = ({ title, value, sub }) => (
  <div className="stat-card">
    <p className="stat-title">{title}</p>
    <h2 className="stat-value">{value}</h2>
    {sub && <p className="stat-sub">{sub}</p>}
  </div>
);

const Analyze = () => {
  const [habits, setHabits] = useState([]);
  const [logs, setLogs] = useState([]);
  const [focusSessions, setFocusSessions] = useState([]);

  useEffect(() => {
    setHabits(JSON.parse(localStorage.getItem("habits")) || []);
    setLogs(JSON.parse(localStorage.getItem("logs")) || []);
    setFocusSessions(JSON.parse(localStorage.getItem("focusSessions")) || []);
  }, []);

  const stats = useMemo(() => {
    const totalHabits = habits.length;
    const completedToday = habits.filter(h => h.done).length;

    const completionRate = totalHabits
      ? Math.round((completedToday / totalHabits) * 100)
      : 0;

    const totalFocusMinutes = focusSessions.reduce((acc, s) => acc + s.minutes, 0);
    const today = new Date().toLocaleDateString();
    const todayFocus = focusSessions
      .filter(s => s.date === today)
      .reduce((acc, s) => acc + s.minutes, 0);

    return {
      totalHabits,
      completedToday,
      completionRate,
      totalFocusMinutes,
      todayFocus,
      totalLogs: logs.length,
    };
  }, [habits, logs, focusSessions]);

  return (
    <div className="page">
      <h2 className="page-title">Productivity Analytics</h2>

      <div className="stats-grid">
        <StatCard title="Habits Today" value={`${stats.completedToday}/${stats.totalHabits}`} sub="Completed" />
        <StatCard title="Completion Rate" value={`${stats.completionRate}%`} sub="Today" />
        <StatCard title="Focus (Today)" value={`${stats.todayFocus} min`} sub="Deep work time" />
        <StatCard title="Total Focus" value={`${stats.totalFocusMinutes} min`} sub="All time" />
      </div>

      <div className="panel-grid">
        <div className="panel">
          <h3>Recent Activity</h3>
          {logs.length === 0 ? (
            <p className="muted">No logs yet.</p>
          ) : (
            logs.slice(-5).reverse().map((log, i) => (
              <div key={i} className="activity-item">
                <span className="activity-date">{log.date}</span>
                <p className="activity-note">{log.note}</p>
              </div>
            ))
          )}
        </div>

        <div className="panel">
          <h3>Insights</h3>
          {stats.completionRate >= 80 && <p className="good">🔥 Strong consistency today. Keep the streak going!</p>}
          {stats.completionRate >= 40 && stats.completionRate < 80 && (
            <p className="ok">🙂 Good progress. Try to finish one more habit.</p>
          )}
          {stats.completionRate < 40 && (
            <p className="warn">⚠️ Low consistency today. Start with one small habit.</p>
          )}

          {stats.todayFocus >= 60 && <p className="good">💪 Great focus session today!</p>}
          {stats.todayFocus < 60 && <p className="muted">⏱ Try to complete one 25-min focus session.</p>}
        </div>
      </div>
    </div>
  );
};

export default Analyze;


