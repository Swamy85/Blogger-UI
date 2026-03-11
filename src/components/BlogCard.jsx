import React from "react";

const BlogCard = ({ blog, onClick }) => {
  return (
    <div
      className="border rounded-2xl p-4 shadow hover:shadow-lg transition cursor-pointer bg-white"
      onClick={onClick}
    >
      <img
        src={blog.cover_image || "https://via.placeholder.com/400x200"}
        alt={blog.title}
        className="w-full h-48 object-cover rounded-lg mb-3"
      />
      <h2 className="text-lg font-bold mb-2">{blog.title}</h2>
      <p className="text-gray-600 text-sm">
        {blog.description?.slice(0, 80)}...
      </p>
      <div className="mt-2 text-sm text-gray-500">👤 {blog.user.name}</div>
    </div>
  );
};

export default BlogCard;
