import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Loader from "../components/Loader";
import BlogCard from "../components/BlogCard";

const Profile = () => {
  const { username } = useParams();
  const [blogs, setBlogs] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserBlogs = async () => {
      try {
        const res = await axios.get(`https://dev.to/api/articles?username=${username}`);
        setBlogs(res.data);
        setUser(res.data[0]?.user || null);
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserBlogs();
  }, [username]);

  if (loading) return <Loader />;

  if (!user)
    return <p className="text-center text-gray-500 p-6">User not found.</p>;

  return (
    <div className="p-6">
      <div className="flex flex-col items-center mb-8">
        <img
          src={user.profile_image}
          alt={user.name}
          className="w-24 h-24 rounded-full mb-3"
        />
        <h1 className="text-2xl font-bold">{user.name}</h1>
        <p className="text-gray-600">@{user.username}</p>
      </div>

      <h2 className="text-xl font-semibold mb-4 text-center">
        Blogs by {user.name}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
};

export default Profile;
