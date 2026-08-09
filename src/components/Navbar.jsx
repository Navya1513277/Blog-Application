import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="public-navbar">
      <div className="logo" onClick={() => navigate("/")} style={{cursor: 'pointer'}}>
        My Blog
      </div>
      <nav>
        <span onClick={() => navigate("/")}>Home</span>
        <span onClick={() => navigate("/create")}>CreateBlog</span>
        <span onClick={() => navigate("/dashboard")}>Dashboard</span>
        <span onClick={() => navigate("/login")}>Login</span>
        <span onClick={() => navigate("/register")}>Register</span>
      </nav>
    </div>
  );
}
export default Navbar;