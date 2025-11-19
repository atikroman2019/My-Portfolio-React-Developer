import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const partnerLogos = [
  {
    id: 1,
    name: "Company Five",
    img: "https://i.ibb.co.com/YBjjwNvL/company5.jpg",
  },
  {
    id: 2,
    name: "Company Four",
    img: "https://i.ibb.co.com/W4RZ9LZ2/company4.png",
  },
  {
    id: 3,
    name: "Company Three",
    img: "https://i.ibb.co.com/n87Vz8S6/company3.png",
  },
  {
    id: 4,
    name: "Company Two",
    img: "https://i.ibb.co.com/yFtPrCWm/company2.png",
  },
  {
    id: 5,
    name: "Company One",
    img: "https://i.ibb.co.com/7J0GSDW4/company1.png",
  },
];


// REPEAT LIST 5 TIMES TO ENSURE FULL LOOPING
const repeatedLogos = [...partnerLogos, ...partnerLogos, ...partnerLogos, ...partnerLogos, ...partnerLogos];

const PartnerSection = () => {
  const [pause, setPause] = useState(false);
  const [verticalMode] = useState(false); // SET TRUE FOR VERTICAL SLIDER
  const slideRef = useRef(null);

  useEffect(() => {
    if (pause) return;

    const scroll = () => {
      if (!slideRef.current) return;

      if (verticalMode) {
        slideRef.current.scrollTop += 1;
        if (slideRef.current.scrollTop >= slideRef.current.scrollHeight / 2) {
          slideRef.current.scrollTop = 0;
        }
      } else {
        slideRef.current.scrollLeft += 1;
        if (slideRef.current.scrollLeft >= slideRef.current.scrollWidth / 2) {
          slideRef.current.scrollLeft = 0;
        }
      }
    };

    const interval = setInterval(scroll, 15);
    return () => clearInterval(interval);
  }, [pause, verticalMode]);

  return (
    <section className="w-full py-20 bg-white">
      <div className="w-11/12 lg:w-4/5 mx-auto">
        {/* TITLE */}
        <div className="text-center mb-14">
          <div className="flex justify-center items-center gap-2 mb-2">
            <span className="w-3 h-3 rounded-full bg-orange-500"></span>
            <p className="text-gray-600 font-medium">Partners</p>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
            REPUTED PARTNERS
          </h1>
        </div>

        {/* SLIDER */}
        <div
          ref={slideRef}
          onMouseEnter={() => setPause(true)}
          onMouseLeave={() => setPause(false)}
          className={`overflow-hidden relative 
            ${verticalMode ? "h-[350px]" : "h-[180px]"}`}
        >
          <div
            className={`flex ${
              verticalMode ? "flex-col" : "flex-row"
            } gap-8 w-max`}
          >
            {repeatedLogos.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.06 }}
                className="min-w-[220px] min-h-[140px] bg-white border 
                border-orange-100 rounded-xl shadow-sm flex flex-col 
                justify-center items-center py-6 px-4"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-20 h-auto object-contain mb-2"
                />
                <p className="text-gray-700 font-semibold text-sm">
                  {item.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerSection;
