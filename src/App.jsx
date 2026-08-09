import { useState, useEffect } from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom"; // 1 sari matrame
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateBlog from "./pages/CreateBlog";
import Dashboard from "./pages/Dashboard";

function App() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const savedBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
    setBlogs(savedBlogs);
  }, []);

  return (
    <BrowserRouter> 
      <Navbar />
      <Routes>
        <Route path="/" element={<Home blogs={blogs} />} />
        <Route path="/dashboard" element={<Dashboard blogs={blogs} setBlogs={setBlogs} />} />
        <Route path="/create" element={<CreateBlog blogs={blogs} setBlogs={setBlogs} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;