import React, { useState } from "react";

const PortfolioSection = () => {
  const categories = [
    "All",
    "UI/UX Design",
    "Branding Design",
    "Graphic Design",
    "App Development",
    "Web Design",
  ];

  const projects = [
    {
      id: 1,
      img: "https://i.ibb.co.com/FkSzBJgr/vocabulary-learning-app-lingo-web-app-1024x768desktop-a4978e.jpg",
      category: "UI/UX Design",
      link: "https://vocabulary-learning-app-lingo.web.app/",
    },
    {
      id: 2,
      img: "https://i.ibb.co.com/xt5z6jjK/debonair-base-surge-sh-1024x768desktop-c57718.jpg",
      category: "Graphic Design",
      link: "http://debonair-base.surge.sh",
    },
    {
      id: 3,
      img: "https://i.ibb.co.com/23LWgybw/dapper-rugelach-624bd9-netlify-app-1024x768desktop-56997e.jpg",
      category: "Branding Design",
      link: "https://dapper-rugelach-624bd9.netlify.app",
    }
  
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section className="py-16 w-full max-w-7xl mx-auto text-center">
      {/* Heading */}
      <h2 className="text-sm text-orange-500 tracking-wider mb-2 animate-fadeIn">
        My Portfolio
      </h2>
      <h1 className="text-3xl md:text-4xl font-extrabold mb-10 animate-fadeIn delay-150">
        VISIT MY PORTFOLIO
      </h1>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-6 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`text-sm font-medium transition-all duration-300 border-b-2 
              ${
                selectedCategory === cat
                  ? "text-orange-500 border-orange-500"
                  : "border-transparent text-gray-500 hover:text-orange-400"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filtered.map((project, index) => (
          <div
            key={project.id}
            onClick={() => window.open(project.link, "_blank")}
            className="relative cursor-pointer overflow-hidden rounded-xl group animate-fadeInUp"
            style={{ animationDelay: `${index * 120}ms` }}
          >
            {/* Image */}
            <img
              src={project.img}
              alt="portfolio"
              className="w-full h-64 object-cover rounded-xl transition-transform duration-700 group-hover:scale-110"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
              <span className="text-white text-lg font-semibold tracking-wide animate-bounce">
                View Project →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Animations */}
      <style>{`
        .animate-fadeIn {
          opacity: 0;
          animation: fadeIn 0.8s forwards;
        }
        .animate-fadeInUp {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeInUp 0.7s forwards;
        }
        @keyframes fadeIn {
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default PortfolioSection;
