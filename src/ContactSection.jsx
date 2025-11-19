import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="w-full py-20 bg-white flex justify-center items-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-11/12 lg:w-4/5 mx-auto"
      >
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="flex justify-center items-center gap-2 mb-2">
            <span className="w-3 h-3 rounded-full bg-orange-500"></span>
            <p className="text-gray-600 font-medium">My Contact</p>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
            I WANT TO HEAR FROM YOU
          </h1>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="p-4 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-400 transition-all duration-300"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-4 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-400 transition-all duration-300"
            />

            <input
              type="text"
              placeholder="Your Phone"
              className="p-4 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-400 transition-all duration-300"
            />
            <input
              type="text"
              placeholder="Subject"
              className="p-4 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-400 transition-all duration-300"
            />

            <textarea
              placeholder="Message"
              rows="5"
              className="md:col-span-2 p-4 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-orange-400 transition-all duration-300"
            ></textarea>

            <button
              type="submit"
              className="md:col-span-2 mt-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-4 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              Send Me Message
            </button>
          </motion.form>

          {/* Right Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Address */}
            <div className="flex items-start gap-4">
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                className="w-12 h-12 flex justify-center items-center bg-orange-100 text-orange-500 rounded-xl shadow-sm"
              >
                <MapPin size={26} />
              </motion.div>
              <div>
                <h3 className="text-lg font-semibold">Address</h3>
                <p className="text-gray-600">
                  202 Dog Hill Lane Beloit, KS 67420
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <motion.div
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-12 h-12 flex justify-center items-center bg-orange-100 text-orange-500 rounded-xl shadow-sm"
              >
                <Phone size={26} />
              </motion.div>
              <div>
                <h3 className="text-lg font-semibold">Phone</h3>
                <p className="text-gray-600">+01589634755</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 1.6 }}
                className="w-12 h-12 flex justify-center items-center bg-orange-100 text-orange-500 rounded-xl shadow-sm"
              >
                <Mail size={26} />
              </motion.div>
              <div>
                <h3 className="text-lg font-semibold">Email</h3>
                <p className="text-gray-600">credesign@gmail.com</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
