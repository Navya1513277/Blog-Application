import Navbar from "../components/Navbar"; 

function Home({ blogs }) {
  const publishedBlogs = blogs.filter(blog => blog.published);

  return (
    <>
      <div className="home-wrapper" style={{padding: '40px'}}>
        <h1 className="home-title">All Blogs</h1>
        {publishedBlogs.length === 0 ? (
          <p>No blogs published yet.</p>
        ) : (
          <div className="blog-grid">
            {publishedBlogs.map(blog => (
              <div key={blog.id} className="blog-card">
                <img src={blog.image} alt="" />
                <h3>{blog.title}</h3>
                <p>{blog.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
export default Home;