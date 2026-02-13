import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const isAuth = localStorage.getItem("auth");

  const logout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h3>Focus & Habit Tracker</h3>
      {isAuth && (
        <div>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/daily-log">Daily Log</Link>
          <Link to="/history">History</Link>
          <Link to="/analyze">Analyze</Link>
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
