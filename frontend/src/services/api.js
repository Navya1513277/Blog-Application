const USERS_KEY = "blog_users";
const CURRENT_USER_KEY = "blog_current_user";
const BLOGS_KEY = "blog_posts";

// --------------------
// USERS
// --------------------

export function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// --------------------
// CURRENT USER
// --------------------

export function getCurrentUser() {
  try {
    return JSON.parse(
      localStorage.getItem(CURRENT_USER_KEY)
    );
  } catch {
    return null;
  }
}

export function setCurrentUser(user) {
  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(user)
  );

  window.dispatchEvent(
    new Event("userChanged")
  );
}

export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);

  window.dispatchEvent(
    new Event("userChanged")
  );
}

// --------------------
// BLOGS
// --------------------

export function getBlogs() {
  try {
    return JSON.parse(localStorage.getItem(BLOGS_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveBlogs(blogs) {
  localStorage.setItem(
    BLOGS_KEY,
    JSON.stringify(blogs)
  );

  window.dispatchEvent(
    new Event("blogsChanged")
  );
}

export function createBlog(blog) {
  const blogs = getBlogs();

  const newBlog = {
    ...blog,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    views: 0,
    likes: 0,
  };

  saveBlogs([newBlog, ...blogs]);

  return newBlog;
}

export function updateBlog(id, updatedData) {
  const blogs = getBlogs();

  const updatedBlogs = blogs.map((blog) =>
    blog.id === id
      ? {
          ...blog,
          ...updatedData,
        }
      : blog
  );

  saveBlogs(updatedBlogs);
}

export function deleteBlog(id) {
  const blogs = getBlogs();

  const updatedBlogs = blogs.filter(
    (blog) => blog.id !== id
  );

  saveBlogs(updatedBlogs);
}