import { useParams, Link } from "react-router-dom";
import blogs from "../data/blogs.json";

function BlogDetails() {
  const { id } = useParams();

  const blog = blogs.find(
    (item) => item.id === Number(id)
  );

  if (!blog) {
    return <h2>Blog Not Found</h2>;
  }

  return (
    <div className="blog-details">
      <img src={blog.image} alt={blog.title} />

      <h1>{blog.title}</h1>

      <p>{blog.author} | {blog.date}</p>

      <p>{blog.content}</p>

      <Link to="/">Back to Blogs</Link>
    </div>
  );
}

export default BlogDetails;