import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    "Home",
    "About",
    "Services",
    "Resume",
    "Portfolio",
    "Testimonial",
    "Blog",
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white mb-10 px-8 py-4 flex items-center justify-between animate-[slideDown_0.7s_ease]">
      <div className="text-2xl flex font-bold text-black">
        My<div className=" w-10 h-10 rounded-full bg-orange-500">Port</div><h2 className="ml-2">Folio</h2>
        </div>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-8">
        {links.map((item) => (
          <a
            key={item}
            href="#"
            className="text-[17px] text-gray-700 relative transition duration-300 hover:text-orange-500 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-orange-500 hover:after:w-full after:transition-all after:duration-300"
          >
            {item}
          </a>
        ))}
      </div>

      {/* Hamburger */}
      <div
        className="md:hidden flex flex-col gap-1 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <span
          className={`w-7 h-[3px] bg-orange-500 transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`}
        ></span>
        <span
          className={`w-7 h-[3px] bg-orange-500 transition-all duration-300 ${open ? "opacity-0" : ""}`}
        ></span>
        <span
          className={`w-7 h-[3px] bg-orange-500 transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`}
        ></span>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-16 right-0 w-48 bg-white shadow-xl flex flex-col gap-4 p-6 transition-all duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {links.map((item) => (
          <a
            key={item}
            href="#"
            className="text-[17px] text-gray-700 hover:text-orange-500 transition duration-300"
          >
            {item}
          </a>
        ))}
      </div>
      <div>
        <button className="btn btn-primary bg-orange-500 font-bold w-20 hover:bg-orange-400">Hire Me</button>
      </div>
    </nav>
  );
};

export default Navbar;
