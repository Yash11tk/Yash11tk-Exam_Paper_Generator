import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  // Animation variants for staggered text
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };
  const handleAuth = () => {
    //if user is logged in, redirect to dashboard else to login
    const token = localStorage.getItem('token');
    if (token) {
      window.location.href = '/dashboard';
    } else {
      window.location.href = '/login';
    }
  }

  return (
    <div className="relative min-h-screen bg-[#09090b] text-zinc-100 overflow-hidden font-sans">
      {/* Background Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[128px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative z-10 pt-20 pb-16 sm:pt-24 lg:pt-32 lg:pb-40">
          <main className="lg:grid lg:grid-cols-12 lg:gap-16">

            {/* Left Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.2 } }
              }}
              className="sm:text-center lg:text-left lg:col-span-7"
            >
              <motion.div variants={fadeInUp}>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-6">
                  ✨ Now with AI-Powered Logic
                </span>
              </motion.div>

              <motion.h1 variants={fadeInUp} className="text-5xl tracking-tight font-extrabold sm:text-6xl md:text-7xl">
                <span className="block mb-2">Generate Professional</span>
                <span className="block bg-linear-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                  Exams in Seconds
                </span>
              </motion.h1>

              <motion.p variants={fadeInUp} className="mt-6 text-lg text-zinc-400 sm:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Stop wasting hours manually selecting questions. Our randomized generator ensures fairness, variety, and speed for any subject or difficulty level.
              </motion.p>

              <motion.div variants={fadeInUp} className="mt-10 flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-4">
                <button onClick={handleAuth} className="flex items-center justify-center px-8 py-4 text-base font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-300 transform hover:-translate-y-1">
                  Get Started Free
                </button>
                <Link to="/demo" className="flex items-center justify-center px-8 py-4 text-base font-semibold rounded-xl text-zinc-300 bg-zinc-800/50 border border-zinc-700 hover:bg-zinc-800 transition-all">
                  Watch Demo
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Visual: Interactive Card UI */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: -2 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="mt-16 lg:mt-0 lg:col-span-5 flex items-center justify-center relative"
            >
              <div className="relative group">
                {/* Glow behind the card */}
                <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>

                <div className="relative bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-2xl backdrop-blur-xl w-full max-w-md">
                  <div className="flex gap-2 mb-6">
                    <div className="h-3 w-3 rounded-full bg-red-500/50" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500/50" />
                    <div className="h-3 w-3 rounded-full bg-green-500/50" />
                  </div>

                  <div className="space-y-4">
                    <div className="h-4 w-1/3 bg-blue-500/20 rounded animate-pulse" />
                    <div className="h-8 w-full bg-zinc-800 rounded-lg" />
                    <div className="space-y-2">
                      <div className="h-4 w-full bg-zinc-800/50 rounded" />
                      <div className="h-4 w-[90%] bg-zinc-800/50 rounded" />
                    </div>
                    <div className="pt-4 grid grid-cols-2 gap-4">
                      <div className="h-12 bg-zinc-800 rounded-xl border border-zinc-700" />
                      <div className="h-12 bg-blue-600/20 rounded-xl border border-blue-500/30" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Home;