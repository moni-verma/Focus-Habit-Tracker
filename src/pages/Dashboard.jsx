import FocusTimer from "../components/FocusTimer";
import HabitList from "../components/HabitList";
import ThreeScene from "../components/ThreeScene";

const Dashboard = () => {
  return (
    <div className="page">
      <h2>Dashboard</h2>
      <ThreeScene />
      <FocusTimer onComplete={() => alert("Focus session completed!")} />
      <HabitList />
    </div>
  );
};

export default Dashboard;

