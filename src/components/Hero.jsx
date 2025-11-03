import React from "react";

export default function Hero(){
  return (
    <section id="home" className="h-screen bg-[#0a192f] text-gray-300 flex flex-col justify-center items-center px-6">
      <div className="max-w-[1000px] mx-auto text-center">
        <p className="text-cyan-400 text-lg mb-2">Hi, my name is</p>
        <h1 className="text-5xl sm:text-7xl font-bold text-gray-100">K. Pavan Sri Ram Reddy</h1>
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-400 mt-3">Full Stack Developer • Machine Learning Enthusiast</h2>

        <p className="text-gray-400 mt-6 max-w-[700px] mx-auto leading-relaxed">
          I build data-driven web applications and machine learning solutions. I enjoy combining strong backend systems with clean UI to solve real world problems.
        </p>

        <div className="mt-8 flex gap-4 justify-center">
          <a href="#projects" className="px-6 py-3 bg-cyan-400 text-[#0a192f] rounded-md font-semibold hover:scale-105 transition">View Projects</a>
          <a href="/assets/K.PAVAN SRIRAM_RESUME.pdf" target="_blank" rel="noreferrer" className="px-6 py-3 border border-gray-600 rounded-md hover:border-cyan-400">Download Resume</a>
        </div>
      </div>
    </section>
  );
}
