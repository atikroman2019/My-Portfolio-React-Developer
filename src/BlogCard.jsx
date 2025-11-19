import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const BlogCard = ({ blog }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03, rotate: 0.2 }}
      transition={{ duration: 0.3 }}
      className="bg-white border border-orange-200 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all"
    >
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-64 object-cover"
      />

      <div className="p-6">
        <p className="text-sm text-gray-500 mb-2">{blog.date}</p>

        <h2 className="text-xl font-semibold mb-4 leading-snug">
          {blog.title}
        </h2>

        <Link
          to={`/blog/${blog.id}`}
          className="text-orange-500 font-semibold flex items-center gap-1 hover:gap-2 transition-all"
        >
          Read More <ArrowRight size={18} />
        </Link>
      </div>
    </motion.div>
  );
};

export default BlogCard;
