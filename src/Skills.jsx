import React, { useState, useEffect, useRef } from 'react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const educationData = [
    {
      degree: "BSc in Computer Science",
      period: "2018-2020",
      description: "Specialized in software engineering and human-computer interaction. Graduated with honors.",
      icon: "🎓"
    },
    {
      degree: "Advanced Web Development",
      period: "2020-2021",
      description: "Mastered modern web technologies and full-stack development methodologies. Can build Modern Websites and Mobile Apps using Modern Technology.",
      icon: "💻"
    }
  ];

  const skillsData = [
    { name: "UI/UX Design", percentage: 90, color: "from-purple-500 to-pink-500" },
    { name: "Frontend Development", percentage: 95, color: "from-blue-500 to-cyan-500" },
    { name: "Backend Development", percentage: 85, color: "from-green-500 to-emerald-500" },
    { name: "Mobile Development", percentage: 80, color: "from-orange-500 to-red-500" },
    { name: "DevOps & Cloud", percentage: 75, color: "from-indigo-500 to-purple-500" },
    { name: "AI & Machine Learning", percentage: 70, color: "from-teal-500 to-blue-500" }
  ];

  const experienceData = [

    {
      role: "UI/UX Designer",
      company: "Creative Agency",
      period: "2018-2020",
      description: "Designed user-centered interfaces for mobile and web applications.",
      projects: "30+ Projects",
      icon: "🎨"
    },
    {
      role: "Full Stack Developer",
      company: "Startup Hub",
      period: "2016-2018",
      description: "Built MVP products and scalable architectures for early-stage startups.",
      projects: "25+ Projects",
      icon: "⚡"
    }
  ];

  // Intersection Observer for scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className={`inline-block mb-4 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="text-amber-400 text-lg font-semibold bg-amber-400/10 px-4 py-2 rounded-full border border-amber-400/20">
              ⭐ 10+ YEARS OF EXPERIENCE
            </span>
          </div>
          <h1 className={`text-4xl sm:text-5xl font-bold text-white mb-6 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Skills & <span className="text-amber-400">Experience</span>
          </h1>
          <p className={`text-xl text-gray-300 max-w-3xl mx-auto transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            A decade of crafting digital experiences and solving complex problems through innovative solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Education Section */}
          <div className={`space-y-6 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}>
            <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl p-8 border border-gray-600/30 hover:border-amber-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-amber-400/10 group">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-amber-400/20 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                  <span className="text-2xl">📚</span>
                </div>
                <h2 className="text-2xl font-bold text-white ml-4">Education</h2>
              </div>
              
              <div className="space-y-6">
                {educationData.map((item, index) => (
                  <div 
                    key={index}
                    className="group/item border-l-2 border-amber-400 pl-4 py-2 hover:border-l-4 transition-all duration-300"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-white group-hover/item:text-amber-400 transition-colors duration-300">
                        {item.degree}
                      </h3>
                      <span className="text-amber-400 text-sm bg-amber-400/10 px-2 py-1 rounded-full">
                        {item.period}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {item.description}
                    </p>
                    <div className="text-2xl mt-2 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300">
                      {item.icon}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className={`space-y-6 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}>
            <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl p-8 border border-gray-600/30 hover:border-blue-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-400/10 group">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                  <span className="text-2xl">⚡</span>
                </div>
                <h2 className="text-2xl font-bold text-white ml-4">Technical Skills</h2>
              </div>
              
              <div className="space-y-6">
                {skillsData.map((skill, index) => (
                  <div 
                    key={index}
                    className="group/item transform hover:scale-105 transition-all duration-300"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white font-medium group-hover/item:text-blue-400 transition-colors duration-300">
                        {skill.name}
                      </span>
                      <span className="text-blue-400 text-sm font-semibold">
                        {skill.percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-3 overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out ${
                          isVisible ? 'w-full' : 'w-0'
                        }`}
                        style={{ 
                          transitionDelay: `${index * 200 + 800}ms`,
                          width: isVisible ? `${skill.percentage}%` : '0%'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Experience Section */}
          <div className={`space-y-6 transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}>
            <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl p-8 border border-gray-600/30 hover:border-green-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-green-400/10 group">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                  <span className="text-2xl">💼</span>
                </div>
                <h2 className="text-2xl font-bold text-white ml-4">Experience</h2>
              </div>    
              <div className="space-y-6">
                {experienceData.map((exp, index) => (
                  <div 
                    key={index}
                    className="group/item p-4 rounded-xl bg-gray-700/30 hover:bg-gray-700/50 border border-transparent hover:border-green-400/30 transition-all duration-300 transform hover:translate-x-2"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-white group-hover/item:text-green-400 transition-colors duration-300">
                          {exp.role}
                        </h3>
                        <p className="text-blue-400 text-sm mt-1">{exp.company}</p>
                      </div>
                      <span className="text-green-400 text-sm bg-green-400/10 p-[7px] rounded-full">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm mb-3 leading-relaxed">
                      {exp.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-amber-400 text-sm font-medium">
                        {exp.projects}
                      </span>
                      <div className="text-xl opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 transform group-hover/item:scale-110">
                        {exp.icon}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 transition-all duration-1000 delay-900 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}>
          {[
            { number: "10+", label: "Years Experience", color: "amber" },
            { number: "100+", label: "Projects Completed", color: "blue" },
            { number: "50+", label: "Happy Clients", color: "green" },
            { number: "50+", label: "Awards Won", color: "amber" },
          ].map((stat, index) => (
            <div 
              key={index}
              className="text-center p-6 bg-gray-800/50 rounded-2xl border border-gray-600/30 hover:border-amber-400/30 transition-all duration-500 hover:scale-105 hover:shadow-lg group"
            >
              <div className={`text-3xl font-bold mb-2 text-${stat.color}-400 group-hover:scale-110 transition-transform duration-300`}>
                {stat.number}
              </div>
              <div className="text-gray-300 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;