import { useNavigate } from "react-router-dom";

function Dashboard({ blogs, setBlogs }) {
  const navigate = useNavigate();

  const handleUpdate = (blog) => {
    navigate("/create", { state: { blogData: blog } });
  };

  const handleSubmit = (id) => {
    const updated = blogs.map(blog => 
      blog.id === id ? { ...blog, published: true } : blog
    );
    setBlogs(updated);
    localStorage.setItem("blogs", JSON.stringify(updated));
    alert("Blog submitted! Now it will show on Home page");
  };

  return (
    <div className="dashboard-wrapper">
      
      <div style={{
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '30px'
      }}>
        <h2 style={{fontSize: '28px', fontWeight: '600'}}>All Blog posts</h2>

        <div style={{display: 'flex', gap: '12px'}}> 
          
          <button 
            onClick={() => navigate("/")}
            style={{
              background: '#6c757d', 
              color: 'white', 
              border: 'none', 
              padding: '10px 20px', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            ← Back to Home
          </button>
          
          <button 
            onClick={() => navigate("/create")}
            style={{
              background: '#007bff', 
              color: 'white', 
              border: 'none', 
              padding: '10px 20px', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            + Add new blog
          </button>
        </div>
      </div>

      <div style={{background: 'white', borderRadius: '8px', padding: '20px'}}>
        <table style={{width: '100%', borderCollapse: 'collapse'}}>
          <thead>
            <tr style={{borderBottom: '2px solid #eee', textAlign: 'left', color: '#777'}}>
              <th style={{padding: '15px 10px'}}>#</th>
              <th style={{padding: '15px 10px'}}>Title</th>
              <th style={{padding: '15px 10px'}}>Details</th>
              <th style={{padding: '15px 10px', textAlign: 'center'}}>Submit</th>
              <th style={{padding: '15px 10px', textAlign: 'center'}}>Update</th>
            </tr>
          </thead>
          <tbody>
            {blogs.length === 0 ? (
              <tr><td colSpan="5" style={{textAlign: 'center', padding: '30px'}}>No blogs yet</td></tr>
            ) : (
              blogs.map((blog, i) => (
                <tr key={blog.id} style={{borderBottom: '1px solid #eee'}}>
                  <td style={{padding: '15px 10px'}}>{i + 1}</td>
                  <td style={{padding: '15px 10px'}}>{blog.title}</td>
                  <td style={{padding: '15px 10px', color: '#666'}}>
                    {blog.content ? blog.content.substring(0, 60) + "..." : "No content"}
                  </td>
                  <td style={{padding: '15px 10px', textAlign: 'center'}}>
                    <button 
                      onClick={() => handleSubmit(blog.id)}
                      disabled={blog.published}
                      style={{
                        background: blog.published ? '#28a745' : '#007bff', 
                        color: 'white', 
                        border: 'none', 
                        padding: '6px 15px', 
                        borderRadius: '5px', 
                        cursor: 'pointer'
                      }}
                    >
                      {blog.published ? 'Submitted' : 'Submit'}
                    </button>
                  </td>
                  <td style={{padding: '15px 10px', textAlign: 'center'}}>
                    <button 
                      onClick={() => handleUpdate(blog)}
                      style={{
                        background: '#17a2b8', 
                        color: 'white', 
                        border: 'none', 
                        padding: '6px 15px', 
                        borderRadius: '5px', 
                        cursor: 'pointer'
                      }}
                    >
                      Update
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default Dashboard;