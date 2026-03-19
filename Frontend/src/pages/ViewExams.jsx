import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axiosConfig';
import { motion } from 'framer-motion';

const ViewExams = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const res = await api.get('/exams');
      setExams(res.data);
    } catch (err) {
      console.error('Error fetching exams:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 py-12 px-4 relative">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-3xl font-bold text-white tracking-tight">Exam Repository</h1>
            <p className="text-zinc-500 mt-1">Access and manage all your generated assessment papers.</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link
              to="/generate"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2"
            >
              <span className="text-xl">+</span> Generate New Exam
            </Link>
          </motion.div>
        </div>

        {exams.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-zinc-900/30 border border-zinc-800 border-dashed rounded-[2rem] p-16 text-center"
          >
            <div className="w-20 h-20 bg-zinc-800/50 rounded-full flex items-center justify-center mx-auto mb-6">
               <svg className="h-10 w-10 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
               </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No exams generated yet</h3>
            <p className="text-zinc-500 mb-8 max-w-sm mx-auto">Your library is empty. Use our engine to create randomized exams in seconds.</p>
            <Link
              to="/generate"
              className="inline-block bg-zinc-100 text-black px-8 py-3 rounded-xl font-bold hover:bg-white transition-all"
            >
              Create My First Exam
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exams.map((exam, index) => (
              <motion.div
                key={exam._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={`/exams/${exam._id}`}
                  className="group block bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-3xl p-7 hover:border-zinc-600 hover:bg-zinc-800/50 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Decorative corner accent */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 blur-2xl group-hover:bg-blue-600/10 transition-colors" />

                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors leading-tight">
                      {exam.examTitle}
                    </h3>
                  </div>
                  
                  {exam.description && (
                    <p className="text-zinc-500 text-sm mb-6 line-clamp-2 leading-relaxed">
                      {exam.description}
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-3 mb-6">
                    <div className="flex items-center text-xs font-semibold text-zinc-400 bg-zinc-950/50 w-fit px-3 py-1.5 rounded-lg border border-zinc-800">
                      <svg className="w-3.5 h-3.5 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      {exam.questions?.length || 0} Questions
                    </div>
                    <div className="flex items-center text-xs font-semibold text-zinc-400 bg-zinc-950/50 w-fit px-3 py-1.5 rounded-lg border border-zinc-800">
                      <svg className="w-3.5 h-3.5 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {exam.totalMarks || exam.questions?.length || 0} Marks Total
                    </div>
                    <div className="flex items-center text-xs font-semibold text-zinc-400 bg-zinc-950/50 w-fit px-3 py-1.5 rounded-lg border border-zinc-800">
                      <svg className="w-3.5 h-3.5 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {new Date(exam.generatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-zinc-800 flex items-center justify-between">
                    <span className="text-blue-400 text-sm font-bold group-hover:underline">
                      Review Paper
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewExams;