import React from "react";
import { useNavigate } from "react-router-dom";

const BlogDetails = ({ blog }) => {
  const navigate = useNavigate();

  if (!blog)
    return (
      <p className="text-center text-gray-500 p-6">
        Select a blog to view details.
      </p>
    );

  return (
    <div className="p-6">
      <button
        className="bg-gray-200 px-4 py-2 rounded-lg mb-4 hover:bg-gray-300"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h1 className="text-2xl font-bold mb-3">{blog.title}</h1>
      <img
        src={blog.cover_image || "https://via.placeholder.com/800x400"}
        alt={blog.title}
        className="w-full h-80 object-cover rounded-lg mb-4"
      />

      <div
        className="text-gray-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: blog.description }}
      />

      <div className="mt-6">
        <button
          className="text-orange-500 underline"
          onClick={() => navigate(`/profile/${blog.user.username}`)}
        >
          View Author Profile →
        </button>
      </div>
    </div>
  );
};

export default BlogDetails;
