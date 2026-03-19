import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ContactUs = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic for handling form submission goes here
    alert("Message sent! Our team will reach out shortly.");
  };

  return (
    <section className="py-24 bg-[#09090b] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Column: Get in Touch */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4">Connect With Us</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Have questions? <br />
              <span className="text-zinc-500">We're here to help.</span>
            </h3>
            <p className="text-zinc-400 text-lg mb-10 max-w-md leading-relaxed">
              Whether you're an individual educator or representing an institution, our team is ready to assist with your custom needs.
            </p>

            <div className="space-y-6">
              {[
                { icon: '📧', label: 'Email us at', value: 'support@examgen.io' },
                { icon: '🏢', label: 'Visit our HQ', value: 'Phagwara-144401, Punjab, IN' },
                { icon: '🌐', label: 'Global Support', value: 'Available 24/7' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center group-hover:border-blue-500/50 transition-colors">
                    <span className="text-xl">{item.icon}</span>
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider">{item.label}</p>
                    <p className="text-white font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 p-8 md:p-10 rounded-[2.5rem] shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-zinc-400 ml-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 outline-none transition-all"
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-zinc-400 ml-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 outline-none transition-all"
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-400 ml-1">Your Message</label>
                <textarea
                  required
                  rows="4"
                  placeholder="How can we help you?"
                  className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 outline-none transition-all resize-none"
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98] flex items-center justify-center gap-2"
              >
                Send Message <span>🚀</span>
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactUs;