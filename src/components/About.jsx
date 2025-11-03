import React from "react";

export default function About(){
  return (
    <section id="about" className="w-full bg-[#0a192f] text-gray-300 py-20 px-6">
      <div className="max-w-[1000px] mx-auto grid sm:grid-cols-2 gap-8 items-center">
        <div className="sm:text-right">
          <h3 className="text-4xl font-bold inline border-b-4 border-cyan-400">About</h3>
        </div>
        <div></div>

        <div className="sm:text-right text-2xl font-bold">
          <p>Hi, I’m K. Pavan. Nice to meet you!</p>
        </div>

        <div>
          <p className="text-gray-400 leading-relaxed">
            I’m a Full Stack Developer and Machine Learning enthusiast. I work on building web apps using React and Node.js, and I implement ML solutions using Python (scikit-learn, pandas, NumPy) and deep learning approaches.
          </p>
          <p className="text-gray-400 mt-4 leading-relaxed">
            I’ve completed multiple semester projects including a content-based Project Recommendation System, a Digital Secure System for campus, and a Real-Time Road Accident Detection system using advanced deep learning. I enjoy building practical systems that combine ML with real-world frontends.
          </p>
        </div>
      </div>
    </section>
  );
}
