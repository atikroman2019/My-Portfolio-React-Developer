import React from "react";
import { motion } from "framer-motion";
import BlogCard from "./BlogCard";
import { blogData } from "./BlogData";

const BlogSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="text-center mb-14">
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex justify-center items-center gap-2"
        >
          <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
          <p className="text-gray-600 font-medium">My Blog</p>
        </motion.div>

        <h1 className="text-4xl md:text-5xl font-bold mt-3">
          LATEST BLOG
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-11/12 lg:w-4/5 mx-auto">
        {blogData.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
