import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { blogData } from "./BlogData";
import { motion } from "framer-motion";

const BlogDetails = () => {
  const { id } = useParams();
  const blog = blogData.find((b) => b.id === parseInt(id));

  const [comments, setComments] = useState(blog.comments || []);
  const [input, setInput] = useState("");

  const handleAddComment = () => {
    if (!input.trim()) return;

    const newComment = {
      id: Date.now(),
      name: "Anonymous User",
      message: input,
    };

    setComments([...comments, newComment]);
    setInput("");
  };

  return (
    <section className="w-11/12 lg:w-3/5 mx-auto py-20">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-6"
      >
        {blog.title}
      </motion.h1>

      <motion.img
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        src={blog.image}
        alt={blog.title}
        className="w-full rounded-xl shadow-lg mb-10"
      />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-lg text-gray-700 leading-relaxed whitespace-pre-line mb-12"
      >
        {blog.content}
      </motion.p>

      {/* Comments Section */}
      <h2 className="text-2xl font-semibold mb-4">Comments</h2>

      <div className="space-y-4 mb-10">
        {comments.length === 0 && (
          <p className="text-gray-500">No comments yet. Be the first!</p>
        )}

        {comments.map((c) => (
          <div
            key={c.id}
            className="p-4 border border-gray-200 rounded-lg shadow-sm bg-gray-50"
          >
            <p className="font-semibold">{c.name}</p>
            <p className="text-gray-700">{c.message}</p>
          </div>
        ))}
      </div>

      {/* Add Comment */}
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Write your comment..."
        className="w-full p-4 border border-gray-300 rounded-xl mb-4"
        rows="4"
      />

      <button
        onClick={handleAddComment}
        className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-semibold shadow-md transition-all"
      >
        Add Comment
      </button>
    </section>
  );
};

export default BlogDetails;
