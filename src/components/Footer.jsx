import React from "react";

export default function Footer(){
  return (
    <footer className="bg-[#0a192f] text-center text-gray-500 py-6">
      © {new Date().getFullYear()} K. Pavan Sri Ram Reddy • Built with React & Tailwind
    </footer>
  );
}
