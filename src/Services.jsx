import React from "react";
import { motion } from "framer-motion";
import { FaPenNib, FaMobileAlt, FaPaintBrush, FaLaptopCode, FaSearch, FaWordpress, FaCogs, FaChartLine } from "react-icons/fa";

const services = [
  { icon: <FaPenNib size={50} />, title: "UI/UX Design", desc: "Creative and modern UI/UX design solutions" },
  { icon: <FaMobileAlt size={50} />, title: "Mobile App", desc: "High‑performance mobile applications" },
  { icon: <FaPaintBrush size={50} />, title: "Graphic Design", desc: "Professional and eye‑catching graphic designs" },
  { icon: <FaLaptopCode size={50} />, title: "Web Developer", desc: "Responsive and powerful websites" },
  { icon: <FaSearch size={50} />, title: "SEO Optimization", desc: "Boost website ranking & online visibility" },
  { icon: <FaWordpress size={50} />, title: "WordPress Developer", desc: "Dynamic & customizable WordPress sites" },
  { icon: <FaCogs size={50} />, title: "App Development", desc: "Scalable and efficient app development" },
  { icon: <FaChartLine size={50} />, title: "Business Strategy", desc: "Smart solutions for business growth" }
];

const ServiceCard = ({ icon, title, desc }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.05, rotate: 1 }}
      className="shadow-xl bg-[#FFF7F1] border border-orange-200 hover:bg-orange-200 rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 group"
    >
      <div className="text-orange-500 group-hover:text-orange-600 transition-all mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 group-hover:text-orange-600">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
};

export default function Services() {
  return (
    <div className="w-full py-20 mt-10 ">
      <div className="text-center mb-14">
        <p className="text-orange-600 font-semibold">My Service</p>
        <h2 className="text-4xl font-bold mt-2">SERVICES I OFFER</h2>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6">
        {services.map((s, i) => (
          <ServiceCard key={i} icon={s.icon} title={s.title} desc={s.desc} />
        ))}
      </div>
    </div>
  );
}
