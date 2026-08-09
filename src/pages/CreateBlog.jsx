import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function CreateBlog({ blogs, setBlogs }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.blogData) {
      const blog = location.state.blogData;
      setTitle(blog.title);
      setContent(blog.content);
      const names = blog.author? blog.author.split(" ") : ["", ""];
      setFirstName(names[0] || "");
      setLastName(names[1] || "");
      setIsEdit(true);
      setEditId(blog.id);
    }
  }, [location.state]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const blogData = {
      id: isEdit? editId : Date.now(),
      title,
      content,
      author: `${firstName} ${lastName}`,
      published: isEdit? blogs.find(b => b.id === editId).published : false 
    };

    let updatedBlogs;
    if (isEdit) {
      // Update case
      updatedBlogs = blogs.map(blog => blog.id === editId? blogData : blog);
      alert("Blog Updated Successfully!");
    } else {
      // New blog case
      updatedBlogs = [blogData,...blogs];
      alert("Blog Created Successfully!");
    }

    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
    setBlogs(updatedBlogs);
    navigate("/dashboard");
  };

  return (
    <div className="create-container" style={{maxWidth: '600px', margin: '40px auto', padding: '30px'}}>
      <h1>{isEdit? "Update Blog" : "Create Blog"}</h1>
      <form className="create-form" onSubmit={handleSubmit}>

        <label>Title</label>
        <input
          type="text"
          placeholder="Write your blog title here..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{width: '100%', padding: '10px', margin: '10px 0'}}
        />

        <label>Content</label>
        <textarea
          rows="6"
          placeholder="Write your blog post here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          style={{width: '100%', padding: '10px', margin: '10px 0'}}
        />

        <div className="name-row" style={{display: 'flex', gap: '20px'}}>
          <div style={{flex: 1}}>
            <label>First Name</label>
            <input
              type="text"
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              style={{width: '100%', padding: '10px', margin: '10px 0'}}
            />
          </div>
          <div style={{flex: 1}}>
            <label>Last Name</label>
            <input
              type="text"
              placeholder="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              style={{width: '100%', padding: '10px', margin: '10px 0'}}
            />
          </div>
        </div>

        <button type="submit" className="btn-submit" style={{padding: '12px 25px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px'}}>
          {isEdit? "Update" : "Submit"}
        </button>
      </form>
    </div>
  );
}
export default CreateBlog;