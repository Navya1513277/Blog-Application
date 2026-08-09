import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Register() {
  const navigate = useNavigate();
  const handleRegister = (e) => {
    e.preventDefault();
    alert("Registered Successfully!");
    navigate("/login");
  }
  
  return (
    <> 
      <div className="form-container">
        <form onSubmit={handleRegister}>
          <h2>Register</h2>

          {/* Username */}
          <div className="form-group">
            <label>Username*</label>
            <input type="text" placeholder="Enter username" required />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email*</label>
            <input type="email" placeholder="Enter email" required />
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password*</label>
            <input type="password" placeholder="Enter password" required />
          </div>

          <button type="submit" className="btn-register">Register</button>

          <p className="link-bottom">You have an Account? <Link to="/login">Login</Link></p>
        </form>
      </div>
    </>
  );
}
export default Register;