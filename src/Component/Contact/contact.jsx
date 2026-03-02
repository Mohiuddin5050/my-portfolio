import React, { useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import Swal from "sweetalert2";

// Parent stagger variant
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

// Child fade-up variant
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 20 },
  },
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);

    setFormData({ name: "", email: "", message: "" });

    Swal.fire({
      title: "Message Sent!",
      html: `Dear <span class="text-purple-500 font-bold">${e.target.name.value}</span>, your message has been delivered successfully.`,
      icon: "success",
      confirmButtonColor: "#a855f7",
    });
  };

  const contactInfo = [
    { icon: <FaEnvelope />, label: "Email", value: "kmmohiuddin@gmail.com" },
    { icon: <FaPhone />, label: "Phone", value: "+880 1780 254 657" },
    {
      icon: <FaMapMarkerAlt />,
      label: "Location",
      value: "Barishal, Bangladesh",
    },
  ];

  return (
    <section id="contact" className="py-10 bg-background-dark text-gray-300">
      <div className="container mx-auto px-6 md:px-16">
        {/* Title */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-4xl md:text-5xl font-bold mb-12 text-center md:text-left"
        >
         Contact <span className="text-purple-500">Me</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info Cards */}
          <motion.div
            className="flex flex-col gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {contactInfo.map((info, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                className="flex items-center gap-4 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 bg-gray-800/50 backdrop-blur-md"
              >
                <div className="text-purple-500 text-3xl">{info.icon}</div>
                <div>
                  <p className="font-semibold text-white">{info.label}</p>
                  <p className="text-gray-300">{info.value}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col gap-4 p-6 bg-gray-800/40 backdrop-blur-md rounded-2xl shadow-lg"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-purple-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 bg-gray-900 text-white"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-purple-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 bg-gray-900 text-white"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              className="w-full px-4 py-3 border border-purple-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 bg-gray-900 text-white"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-purple-500 text-white font-semibold rounded-xl hover:bg-purple-700 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
