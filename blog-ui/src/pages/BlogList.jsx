import blogs from "../data/blogs.json";
import BlogCard from "../components/BlogCard";

function BlogList() {
  return (
    <div className="blog-container">
      <h1>Latest Blogs</h1>

      <div className="blog-grid">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
}

export default BlogList;