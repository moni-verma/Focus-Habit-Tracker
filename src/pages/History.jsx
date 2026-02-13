const History = () => {
  const logs = JSON.parse(localStorage.getItem("logs")) || [];

  return (
    <div className="page">
      <h2>History</h2>
      {logs.map((log, i) => (
        <div key={i} className="card">
          <strong>{log.date}</strong>
          <p>{log.note}</p>
        </div>
      ))}
    </div>
  );
};

export default History;
