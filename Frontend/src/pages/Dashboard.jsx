import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axiosConfig';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalQuestions: 0,
    totalExams: 0,
    subjects: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [questionsRes, examsRes] = await Promise.all([
        api.get('/questions'),
        api.get('/exams')
      ]);

      const questions = questionsRes.data;
      const exams = examsRes.data;
      const subjects = [...new Set(questions.map(q => q.subject))];

      setStats({
        totalQuestions: questions.length,
        totalExams: exams.length,
        subjects: subjects
      });
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="relative">
            <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
            <div className="mt-4 text-zinc-400 font-medium animate-pulse text-center">Loading...</div>
        </div>
      </div>
    );
  }

  // Animation Variant for cards
  const containerVars = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 py-12 px-4 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-10"
        >
            <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">Welcome Back</h1>
            <p className="text-zinc-400">Here's an overview of your exam generation engine.</p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div 
            variants={containerVars}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
        >
          {/* Card 1 */}
          <motion.div variants={itemVars} className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 p-6 rounded-2xl hover:border-blue-500/50 transition-colors group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm font-medium mb-1">Total Questions</p>
                <p className="text-4xl font-bold text-white group-hover:text-blue-400 transition-colors">{stats.totalQuestions}</p>
              </div>
              <div className="bg-blue-500/10 rounded-xl p-4 border border-blue-500/20">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div variants={itemVars} className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 p-6 rounded-2xl hover:border-emerald-500/50 transition-colors group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm font-medium mb-1">Generated Exams</p>
                <p className="text-4xl font-bold text-white group-hover:text-emerald-400 transition-colors">{stats.totalExams}</p>
              </div>
              <div className="bg-emerald-500/10 rounded-xl p-4 border border-emerald-500/20">
                <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div variants={itemVars} className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 p-6 rounded-2xl hover:border-purple-500/50 transition-colors group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm font-medium mb-1">Active Subjects</p>
                <p className="text-4xl font-bold text-white group-hover:text-purple-400 transition-colors">{stats.subjects.length}</p>
              </div>
              <div className="bg-purple-500/10 rounded-xl p-4 border border-purple-500/20">
                <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <Link to="/questions" className="group bg-zinc-900/40 border border-zinc-800 p-8 rounded-2xl hover:bg-zinc-800/60 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Manage Bank</h3>
                <p className="text-zinc-400">Add, view, and organize your question repository</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                 <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                 </svg>
              </div>
            </div>
          </Link>

          <Link to="/generate" className="group bg-blue-600 p-8 rounded-2xl hover:bg-blue-500 transition-all duration-300 shadow-[0_20px_40px_rgba(37,99,235,0.15)]">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Generate Exam</h3>
                <p className="text-blue-100/80">Launch our AI-driven randomization engine</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                 <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                 </svg>
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Subjects */}
        {stats.subjects.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-zinc-900/30 border border-zinc-800 p-8 rounded-2xl backdrop-blur-sm"
          >
            <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
               <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
               Your Question Bank
            </h2>
            <div className="flex flex-wrap gap-3">
              {stats.subjects.map((subject, index) => (
                <span key={index} className="bg-zinc-800/50 text-zinc-300 px-5 py-2.5 rounded-xl text-sm font-medium border border-zinc-700 hover:border-blue-500/50 hover:text-white transition-all cursor-default">
                  {subject}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;