import React, { useEffect, useState } from "react";
import axios from "axios";
import BlogCard from "../components/BlogCard";
import Loader from "../components/Loader";
import { useNavigate } from "react-router-dom";

const Home = ({ onBlogSelect, searchQuery }) => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get("https://dev.to/api/articles?per_page=12");
        setBlogs(res.data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const filteredBlogs = blogs.filter((b) =>
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {loading ? (
        <Loader />
      ) : filteredBlogs.length > 0 ? (
        filteredBlogs.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={blog}
            onClick={() => {
              onBlogSelect(blog);
              navigate(`/blog/${blog.id}`);
            }}
          />
        ))
      ) : (
        <p className="text-center text-gray-500 col-span-3">No blogs found.</p>
      )}
    </div>
  );
};

export default Home;
