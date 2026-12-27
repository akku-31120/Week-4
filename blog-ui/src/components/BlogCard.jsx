import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div className="blog-card">
      <img src={blog.image} alt={blog.title} />

      <h2>{blog.title}</h2>

      <p>{blog.description}</p>

      <p>{blog.author} | {blog.date}</p>

      <Link to={`/blog/${blog.id}`}>
        Read More
      </Link>
    </div>
  );
}

export default BlogCard;