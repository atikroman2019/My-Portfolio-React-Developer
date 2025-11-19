import { useState, useEffect } from "react";
import ProfilePic from './assets/new.png';

export default function Banner() {
  const words = ["Designer", "Developer"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Typing animation logic
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !deleting) {
      setTimeout(() => setDeleting(true), 700);
      return;
    }

    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));
    }, deleting ? 60 : 120);

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index, words]);

  return (
    <div className="relative flex flex-col md:flex-row items-center overflow-hidden bg-[#FFF5EB] py-2 px-6">

      {/* Left Side: Text */}
      <div className="flex-1 max-w-3xl ml-10  relative z-10 text-center md:text-left md:pr-10">
        <p className="text-orange-600 font-medium mb-3 flex items-center justify-center md:justify-start gap-2">
          <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
          I AM DESIGNER
        </p>

        <h1 className="text-5xl font-bold leading-tight">
          Creative Design<br />
          and Web{" "}
          <span className="text-orange-500">
            {words[index].substring(0, subIndex)}
            <span className="border-r-2 border-orange-600 animate-pulse ml-1"></span>
          </span>
        </h1>

        <p className="mt-6 text-gray-700 max-w-xl mx-auto md:mx-0">
          Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus.
        </p>

        <button className="mt-8 bg-orange-500 text-white px-8 py-3 rounded-xl text-lg font-semibold hover:bg-orange-600 transition">
          Download My CV
        </button>
      </div>

      {/* Right Side: Image + animations */}
      <div className="flex-1 relative w-full md:w-[900px] h-[450px] mt-10 md:mt-0">
        {/* Background diagonal lines behind image */}
        <div className="absolute inset-0 overflow-hidden">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="absolute w-[2px] h-40"
              style={{
                left: `${i * 15 + 5}%`,
                top: `-50px`,
                backgroundColor: i % 2 === 0 ? "rgba(0,0,0,0.25)" : "#FF6B00",
                animation: `diagonalMove 3s linear infinite`,
                animationDelay: `${i * 0.5}s`,
              }}
            ></span>
          ))}
        </div>

        {/* Profile Image on top of lines */}
        <div className="w-full h-full rounded-2xl relative z-10">
          <img
            src={ProfilePic}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Sun-shaped object */}
        <div className="absolute -top-16 -right-16 w-24 h-24 bg-yellow-400 rounded-full shadow-xl animate-bounceSlow z-0 flex items-center justify-center">
          <div className="w-4 h-12 bg-yellow-300 rotate-45 absolute"></div>
          <div className="w-4 h-12 bg-yellow-300 rotate-90 absolute"></div>
          <div className="w-4 h-12 bg-yellow-300 rotate-135 absolute"></div>
          <div className="w-4 h-12 bg-yellow-300 rotate-180 absolute"></div>
          <div className="w-4 h-12 bg-yellow-300 rotate-225 absolute"></div>
          <div className="w-4 h-12 bg-yellow-300 rotate-270 absolute"></div>
          <div className="w-4 h-12 bg-yellow-300 rotate-315 absolute"></div>
        </div>

        {/* Circle/ball bouncing */}
        <div className="absolute bottom-10 left-10 w-12 h-12 bg-orange-500 rounded-full shadow-lg animate-bounceSlow z-0"></div>
      </div>

      {/* Inline CSS for animations */}
      <style>{`
        @keyframes diagonalMove {
          0% { transform: translate(0, 0); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translate(400px, 400px); opacity: 0; }
        }

        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-30px); }
        }

        .animate-bounceSlow {
          animation: bounceSlow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
