import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed w-full bg-[#0a192f] text-gray-300 z-50 shadow-md">
      <div className="max-w-[1200px] mx-auto flex justify-between items-center p-5">
        <h1 className="text-2xl font-bold text-cyan-400">Pavan</h1>
        <ul className="hidden md:flex space-x-8">
          <li className="hover:text-cyan-400 cursor-pointer">Home</li>
          <li className="hover:text-cyan-400 cursor-pointer">About</li>
          <li className="hover:text-cyan-400 cursor-pointer">Projects</li>
          <li className="hover:text-cyan-400 cursor-pointer">Contact</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
