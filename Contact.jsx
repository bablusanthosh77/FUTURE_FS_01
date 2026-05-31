import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, Copy, Check } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [copiedText, setCopiedText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const contactDetails = [
    {
      label: "Email",
      value: "bablusanthosh77@gmail.com",
      icon: <Mail className="w-5 h-5 text-rose-400" />,
      action: "mailto:bablusanthosh77@gmail.com",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/bablu-santhosh-dasari-764b613a6",
      icon: (
        <svg className="w-5 h-5 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      action: "https://www.linkedin.com/in/bablu-santhosh-dasari-764b613a6/",
    },
    {
      label: "GitHub",
      value: "github.com/bablusanthosh77",
      icon: (
        <svg className="w-5 h-5 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
      action: "https://github.com/bablusanthosh77",
    },
  ];

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(""), 2000);
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) tempErrors.message = "Message cannot be empty";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    /* 
      =========================================
      EmailJS INTEGRATION TEMPLATE PLACEHOLDER
      =========================================
      To activate EmailJS, install @emailjs/browser:
      $ npm install @emailjs/browser
      
      Then import and configure inside this function:
      
      import emailjs from '@emailjs/browser';
      
      emailjs.sendForm(
        'YOUR_SERVICE_ID', 
        'YOUR_TEMPLATE_ID', 
        e.target, 
        'YOUR_PUBLIC_KEY'
      )
      .then((result) => {
          console.log(result.text);
          setSubmitSuccess(true);
      }, (error) => {
          console.log(error.text);
      });
    */

    // Simulate sending message
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 dark:bg-zinc-950 bg-slate-50 transition-colors duration-300 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold font-mono tracking-widest text-cyan-500 uppercase"
          >
            Get In Touch
          </motion.h2>
          
          <motion.h3
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 text-3xl md:text-4xl font-bold tracking-tight dark:text-white text-zinc-900"
          >
            Contact Me
          </motion.h3>
          <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Column 1: Info Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <h4 className="text-2xl font-bold dark:text-white text-zinc-800 font-sans tracking-tight">
                Let's discuss your next project!
              </h4>
              <p className="text-sm dark:text-zinc-400 text-zinc-600 leading-relaxed font-sans">
                Have an internship role, client application, or complex technical problem you need solved? Send a message, or connect directly through any of my social profiles.
              </p>
            </div>

            <div className="space-y-4">
              {contactDetails.map((detail, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-5 rounded-2xl dark:glass-card glass-card-light shadow-sm dark:shadow-none border dark:border-zinc-900 border-zinc-200/60 bg-white dark:bg-zinc-950/10 flex items-center justify-between group hover:border-indigo-500/20 transition-all duration-300"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-xl dark:bg-zinc-900 bg-indigo-50 group-hover:scale-105 transition-transform duration-300">
                      {detail.icon}
                    </div>
                    <div>
                      <span className="block text-xs font-semibold dark:text-zinc-500 text-zinc-400 font-mono">
                        {detail.label}
                      </span>
                      <a
                        href={detail.action}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold dark:text-zinc-300 text-zinc-700 hover:text-indigo-500 dark:hover:text-white transition-colors duration-300"
                      >
                        {detail.value}
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy(detail.value)}
                    className="p-2 rounded-lg dark:hover:bg-zinc-900 hover:bg-zinc-100 dark:text-zinc-500 text-zinc-400 dark:hover:text-zinc-300 hover:text-zinc-700 cursor-pointer transition-colors duration-300"
                    aria-label="Copy info"
                  >
                    {copiedText === detail.value ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Column 2: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 p-8 rounded-3xl dark:glass-card glass-card-light shadow-md dark:shadow-none border dark:border-zinc-900 border-zinc-200/60 bg-white dark:bg-zinc-950/10 relative overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-xs font-bold font-mono dark:text-zinc-400 text-zinc-600 uppercase tracking-widest">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter name"
                  className={`w-full px-4 py-3.5 rounded-xl border dark:bg-zinc-900 bg-zinc-50 text-sm dark:text-white text-zinc-900 focus:outline-none transition-all duration-300 ${
                    errors.name
                      ? "border-red-500/80 focus:ring-1 focus:ring-red-500 shadow-md shadow-red-500/10"
                      : "dark:border-zinc-800 border-zinc-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  }`}
                />
                {errors.name && <p className="text-xs font-semibold text-red-500">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-xs font-bold font-mono dark:text-zinc-400 text-zinc-600 uppercase tracking-widest">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  className={`w-full px-4 py-3.5 rounded-xl border dark:bg-zinc-900 bg-zinc-50 text-sm dark:text-white text-zinc-900 focus:outline-none transition-all duration-300 ${
                    errors.email
                      ? "border-red-500/80 focus:ring-1 focus:ring-red-500 shadow-md shadow-red-500/10"
                      : "dark:border-zinc-800 border-zinc-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  }`}
                />
                {errors.email && <p className="text-xs font-semibold text-red-500">{errors.email}</p>}
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-xs font-bold font-mono dark:text-zinc-400 text-zinc-600 uppercase tracking-widest">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Enter your message..."
                  className={`w-full px-4 py-3.5 rounded-xl border dark:bg-zinc-900 bg-zinc-50 text-sm dark:text-white text-zinc-900 focus:outline-none transition-all duration-300 ${
                    errors.message
                      ? "border-red-500/80 focus:ring-1 focus:ring-red-500 shadow-md shadow-red-500/10"
                      : "dark:border-zinc-800 border-zinc-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  }`}
                />
                {errors.message && <p className="text-xs font-semibold text-red-500">{errors.message}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold shadow-lg shadow-indigo-500/15 dark:shadow-indigo-500/5 hover:shadow-indigo-500/35 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 transition-all duration-300 cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </>
                )}
              </button>

              {/* Status Alert Message */}
              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl dark:bg-green-500/10 bg-green-50 text-green-500 text-xs font-bold text-center border border-green-500/20"
                >
                  Thank you! Your message has been sent successfully. I will get back to you shortly.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
