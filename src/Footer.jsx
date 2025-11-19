
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  // Animation styles as objects for inline styling
  const animationStyles = {
    fadeInUp: {
      animation: 'fadeInUp 0.8s ease-out forwards'
    },
    fadeIn: {
      animation: 'fadeIn 0.8s ease-out forwards'
    },
    glow: {
      animation: 'glow 2s ease-in-out infinite'
    },
    slideIn: {
      animation: 'slideIn 1s ease-out forwards'
    },
    shimmer: {
      backgroundSize: '200% 100%',
      animation: 'shimmer 3s infinite'
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
      {/* Animated top border */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-cyan-400"
        style={animationStyles.shimmer}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

          {/* Brand Section */}
          <div style={animationStyles.fadeInUp}>
            <div className="mb-6">
              <div className="text-2xl flex font-bold text-white">
                My<div className=" w-10 h-10 rounded-full bg-orange-500">Port</div><h2 className="ml-2">Folio</h2>
              </div>

              <div
                className="w-12 h-1 bg-gradient-to-r from-pink-500 to-cyan-400 mt-2"
                style={animationStyles.slideIn}
              ></div>
            </div>

            <p className="text-gray-300 leading-relaxed mb-6 text-sm lg:text-base">
              At zero eos et accusamus et iusto odio dign ducimus qui blanditis praesentum
              volup deleniti atque corrupti quos dolores et molestas excepturi sint occaecati
            </p>

            <div className="flex items-center space-x-2 group cursor-pointer transition-transform duration-300 hover:translate-x-2">
              <span className="text-lg">✉️</span>
              <a
                href="mailto:credesign@gmail.com"
                className="text-cyan-400 font-medium hover:text-pink-500 transition-colors duration-300"
              >
                atikroman2016@gmail.com
              </a>
            </div>
          </div>

          {/* Explore Links Section */}
          <div style={{ ...animationStyles.fadeInUp, animationDelay: '0.2s' }}>
            <h3 className="text-xl font-semibold mb-6 relative inline-block">
              Explore Link
              <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-pink-500 to-cyan-400"></div>
            </h3>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <ul className="space-y-3">
                  {['About', 'Resume', 'Portfolio', 'Blog'].map((item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase()}`}
                        className="text-gray-300 hover:text-white transition-all duration-300 group flex items-center"
                      >
                        <span className="opacity-0 group-hover:opacity-100 text-pink-500 mr-2 transition-all duration-300">›</span>
                        <span className="group-hover:translate-x-2 transition-transform duration-300">
                          {item}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <ul className="space-y-3">
                  {['UI/UX Design', 'Mobile App', 'Graphics Design', 'Web Developer'].map((item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase().replace(' ', '-')}`}
                        className="text-gray-300 hover:text-white transition-all duration-300 group flex items-center"
                      >
                        <span className="opacity-0 group-hover:opacity-100 text-pink-500 mr-2 transition-all duration-300">›</span>
                        <span className="group-hover:translate-x-2 transition-transform duration-300">
                          {item}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Services & Social Section */}
          <div style={{ ...animationStyles.fadeInUp, animationDelay: '0.4s' }}>
            <h3 className="text-xl font-semibold mb-6 relative inline-block">
              My Services
              <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-pink-500 to-cyan-400"></div>
            </h3>

            <div className="mt-4">
              <h4 className="text-gray-300 font-medium mb-4">Follow me</h4>
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: '💼', label: 'LinkedIn' },
                  { icon: '🎨', label: 'Dribbble' },
                  { icon: '💻', label: 'GitHub' },
                  { icon: '📸', label: 'Instagram' },
                  { icon: '🐦', label: 'Twitter' }
                ].map((social, index) => (
                  <a
                    key={social.label}
                    href="#"
                    className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-pink-500/25 hover:bg-gradient-to-br from-pink-500 to-cyan-400"
                    aria-label={social.label}
                    style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                  >
                    <span className="text-lg transition-transform duration-300 hover:scale-125">
                      {social.icon}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div
          className="mt-12 pt-8 border-t border-gray-700"
          style={{ ...animationStyles.fadeIn, animationDelay: '0.8s' }}
        >
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-white text-sm text-center lg:text-left">
              <Link to='/error'><button className='text-white hover:text-orange-500'>Terms & Condition</button></Link>
              
            </div>
             <div className="text-white text-sm text-center lg:text-left">
              <Link to='/error'><button className='text-white hover:text-orange-500'>Privacy Policy</button></Link>
              
            </div>
          </div>
          <div className="text-center mt-6">
            <p className="text-gray-400 text-xs">
              &copy; 2025 Atikur Rahman. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Global styles */}
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes glow {
          0%, 100% {
            text-shadow: 0 0 10px rgba(236, 72, 153, 0.5);
          }
          50% {
            text-shadow: 0 0 20px rgba(34, 211, 238, 0.8);
          }
        }
        
        @keyframes slideIn {
          from {
            width: 0;
            opacity: 0;
          }
          to {
            width: 3rem;
            opacity: 1;
          }
        }
        
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;