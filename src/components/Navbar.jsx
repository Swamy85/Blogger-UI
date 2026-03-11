import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ onSearch }) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(query);
    navigate("/");
  };

  return (
    <nav className="bg-orange-500 text-white p-4 flex flex-col sm:flex-row justify-between items-center shadow-lg">
      <h1
        className="text-2xl font-bold cursor-pointer"
        onClick={() => navigate("/")}
      >
        Blogger UI
      </h1>

      <form
        onSubmit={handleSearch}
        className="mt-3 sm:mt-0 flex bg-white rounded-lg overflow-hidden"
      >
        <input
          type="text"
          placeholder="Search blogs..."
          className="p-2 text-gray-800 outline-none w-48 sm:w-72"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          className="bg-orange-600 text-white px-4 hover:bg-orange-700 transition"
        >
          🔍
        </button>
      </form>
    </nav>
  );
};

export default Navbar;
