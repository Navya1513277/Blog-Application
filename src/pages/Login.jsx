import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar"; 

function Login() {
  const navigate = useNavigate();
  const handleLogin = (e) => { 
    e.preventDefault();
    navigate("/dashboard");
  }
  
  return (
    <> 
      {/* <Navbar /> */}
      <div className="form-container">
        <form onSubmit={handleLogin}>
          <h2>Login</h2>

          {/* Email */}
          <div className="form-group">
            <label>Email*</label>
            <input type="email" placeholder="Your email address" required />
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password*</label>
            <input type="password" placeholder="****" required />
          </div>

          <a href="#" className="forgot-link">Forgot your password?</a>

          <div className="login-actions">
            <button type="submit" className="btn-login">Log In</button> 
            <Link to="/register" className="signup-link">Sign Up</Link>
          </div>
        </form>
      </div>
    </>
  );
}
export default Login;