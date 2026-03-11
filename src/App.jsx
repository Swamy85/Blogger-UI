import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BlogDetails from "./pages/BlogDetails";
import Profile from "./pages/Profile";
import { Routes, Route } from "react-router-dom";

const App = () => {
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar onSearch={setSearchQuery} />
      <Routes>
        <Route
          path="/"
          element={<Home onBlogSelect={setSelectedBlog} searchQuery={searchQuery} />}
        />
        <Route
          path="/blog/:id"
          element={<BlogDetails blog={selectedBlog} />}
        />
        <Route path="/profile/:username" element={<Profile />} />
      </Routes>
    </div>
  );
};

export default App;
