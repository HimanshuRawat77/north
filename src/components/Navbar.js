import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">My Website</h1>
        <div className="flex space-x-4">
          <button className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600">
            Home
          </button>
          <button className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600">
            About
          </button>
          <button className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600">
            Contact
          </button>
        </div>
      </div>
    </nav>
  );
}
