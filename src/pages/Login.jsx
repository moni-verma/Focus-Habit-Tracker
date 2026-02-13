import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const login = () => {
    localStorage.setItem("auth", true);
    navigate("/dashboard");
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <input placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button onClick={login}>Login</button>
      <p onClick={() => navigate("/signup")} className="link">Create Account</p>
    </div>
  );
};

export default Login;

