import React from "react";

export default function Contact(){
  return (
    <section id="contact" className="bg-[#112240] text-gray-300 py-20 px-6">
      <div className="max-w-[800px] mx-auto text-center">
        <h2 className="text-3xl font-bold text-cyan-400 mb-6">Get In Touch</h2>
        <p className="text-gray-400 mb-6">I’m open to internships and project collaborations. You can reach me at:</p>
        <p className="text-gray-200 font-medium">Email: <a href="mailto:pavansriram7544@gmail.com" className="text-cyan-400">pavansriram7544@gmail.com</a></p>
        <p className="text-gray-200 font-medium">Phone: <a href="tel:+918142292798" className="text-cyan-400">8142292798</a></p>
      </div>
    </section>
  );
}
