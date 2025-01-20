import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function LeftMenu() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div
      className={`bg-gray-100 transition-all duration-300 ease-in-out ${
        isCollapsed ? "w-16" : "w-64"
      } lg:w-64 md:w-48`}
    >
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="p-2 m-2 bg-gray-200 rounded"
      >
        {isCollapsed ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
      </button>
      <ul className={`p-4 ${isCollapsed ? "hidden" : ""}`}>
        <li className="mb-2">Menu Item 1</li>
        <li className="mb-2">Menu Item 2</li>
        <li className="mb-2">Menu Item 3</li>
      </ul>
    </div>
  );
}
