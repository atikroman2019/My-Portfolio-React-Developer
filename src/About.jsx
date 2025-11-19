import React from "react";
import AboutImg from "./assets/download.png"; 

export default function About() {
  return (
    <div className="w-full bg-white py-20 px-6 md:px-20">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        {/* LEFT IMAGE */}
        <div
          className="relative group"
          data-aos="fade-right"
        >
          <div className="absolute inset-0 rounded-3xl bg-orange-200 opacity-20 blur-xl group-hover:opacity-30 transition duration-500"></div>

          <img
            src={AboutImg}
            alt="Profile"
            className="rounded-3xl w-full object-cover shadow-xl transform group-hover:scale-105 transition duration-700"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div data-aos="fade-left">
          {/* Top Badge */}
          <p className="text-orange-500 font-medium flex items-center gap-2 mb-2">
            <span className="w-3 h-3 bg-orange-500 rounded-full animate-ping"></span>
            About Me
          </p>

          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
            I Can <span className="text-orange-500">Design Anything</span> You Want
          </h1>

          <p className="text-gray-600 mb-10 leading-relaxed">
            Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit
            quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda
            est. Temporibus autem quibusdam et aut officiis. Nam libero tempore.
          </p>

          {/* Stats */}
          <div className="flex items-center gap-10 mb-8">

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center animate-bounce">
                <span className="text-orange-600 text-xl font-bold">71+</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold">Complete Project</h4>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center animate-bounce delay-150">
                <span className="text-orange-600 text-xl font-bold">2+</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold">Year of experience</h4>
              </div>
            </div>

          </div>

          {/* Features List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 text-gray-700 mb-10">

            <p className="flex items-center gap-2">
              <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
              Work simple and clean design
            </p>

            <p className="flex items-center gap-2">
              <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
              Web Design Full stack
            </p>

            <p className="flex items-center gap-2">
              <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
              New idea and user-friendly design
            </p>

            <p className="flex items-center gap-2">
              <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
              Unlimited Revisions
            </p>
          </div>

          {/* Button */}
          <button className="bg-orange-500 text-white px-10 py-3 rounded-xl text-lg font-semibold shadow-lg hover:bg-orange-600 transform hover:scale-105 transition duration-300">
            Download My CV
          </button>
        </div>

      </div>
    </div>
  );
}
