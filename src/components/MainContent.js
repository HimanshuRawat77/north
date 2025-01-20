import React from "react";

export default function MainContent({ children }) {
  return (
    <div className="p-4 mt-16">
      <h2 className="text-2xl font-bold mb-4">Main Content</h2>
      {children}
    </div>
  );
}
