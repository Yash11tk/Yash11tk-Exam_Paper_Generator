import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/axiosConfig';
import { motion } from 'framer-motion';

const ExamDetail = () => {
  const { id } = useParams();
  const [exam, setExam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAnswers, setShowAnswers] = useState(false);

  useEffect(() => {
    fetchExam();
  }, [id]);

  const fetchExam = async () => {
    try {
      const res = await api.get(`/exams/${id}`);
      setExam(res.data);
    } catch (err) {
      console.error('Error fetching exam:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!exam) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="text-center bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
          <h2 className="text-2xl font-bold text-white mb-4">Exam not found</h2>
          <Link to="/exams" className="text-blue-500 hover:text-blue-400 font-medium">
            ← Back to Repository
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] py-12 px-4 print:bg-white print:py-0 print:px-0 transition-colors duration-500">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Actions - Hidden during Print */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 print:hidden"
        >
          <Link
            to="/exams"
            className="text-zinc-400 hover:text-white transition-colors flex items-center font-medium group"
          >
            <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span> Back to Exams
          </Link>
          <div className="flex gap-3 w-full md:w-auto">
            <button
              onClick={() => setShowAnswers(!showAnswers)}
              className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl border font-semibold transition-all ${
                showAnswers 
                ? 'bg-emerald-600/10 border-emerald-500/50 text-emerald-400' 
                : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700'
              }`}
            >
              {showAnswers ? 'Hide' : 'Reveal'} Answers
            </button>
            <button
              onClick={handlePrint}
              className="flex-1 md:flex-none px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 shadow-lg shadow-blue-600/20 transition-all"
            >
              🖨️ Print Paper
            </button>
          </div>
        </motion.div>

        {/* Exam Paper Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-zinc-900 border border-zinc-800 rounded-[2rem] p-8 md:p-12 shadow-2xl print:bg-white print:text-black print:border-none print:shadow-none print:p-0 print:rounded-none transition-all"
        >
          {/* Paper Watermark / Brand */}
          <div className="flex justify-between items-start mb-10 border-b border-zinc-800 pb-8 print:border-gray-300">
            <div className="space-y-2">
              <h1 className="text-4xl font-black text-white print:text-black tracking-tight uppercase">
                {exam.examTitle}
              </h1>
              {exam.description && (
                <p className="text-zinc-400 print:text-gray-600 italic text-lg">{exam.description}</p>
              )}
            </div>
            <div className="hidden md:block text-right print:block">
               <div className="text-blue-500 font-bold text-xl mb-1">Exam<span className="text-white print:text-black font-light">Gen</span></div>
               <div className="text-zinc-500 print:text-gray-400 text-xs uppercase tracking-widest font-bold">Secure Paper</div>
            </div>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 bg-zinc-950/50 print:bg-gray-50 p-6 rounded-2xl border border-zinc-800 print:border-gray-200">
            <div>
              <p className="text-[10px] text-zinc-500 print:text-gray-400 uppercase font-black mb-1 tracking-tighter">Candidate Name</p>
              <div className="h-6 border-b border-zinc-800 print:border-gray-300"></div>
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 print:text-gray-400 uppercase font-black mb-1 tracking-tighter">Roll Number</p>
              <div className="h-6 border-b border-zinc-800 print:border-gray-300"></div>
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 print:text-gray-400 uppercase font-black mb-1 tracking-tighter">Max Marks</p>
              <p className="font-bold text-white print:text-black">{exam.totalMarks || exam.questions?.length || 0}</p>
            </div>
            <div>
              <p className="text-[10px] text-zinc-500 print:text-gray-400 uppercase font-black mb-1 tracking-tighter">Date</p>
              <p className="font-bold text-white print:text-black">{new Date(exam.generatedAt).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Instructions Block */}
          <div className="mb-12 print:mb-8">
            <h3 className="text-zinc-400 print:text-gray-900 font-bold text-sm uppercase mb-4 tracking-widest flex items-center gap-2">
               Instructions
               <span className="h-[1px] flex-1 bg-zinc-800 print:bg-gray-200"></span>
            </h3>
            <ul className="grid md:grid-cols-2 gap-x-12 gap-y-2 text-sm text-zinc-500 print:text-gray-700 list-inside list-disc">
              <li>Check that there are {exam.questions?.length} printed questions.</li>
              <li>Each question carries equal weightage.</li>
              <li>Darken only one circle for each question.</li>
              <li>Calculators are prohibited unless specified.</li>
            </ul>
          </div>

          {/* Questions Section */}
          <div className="space-y-12 print:space-y-8">
            {exam.questions && exam.questions.length > 0 ? (
              exam.questions.map((question, index) => (
                <div key={question._id || index} className="group relative">
                  <div className="flex items-start gap-6">
                    <span className="flex-none w-10 h-10 bg-zinc-800 print:bg-gray-100 rounded-full flex items-center justify-center font-black text-blue-500 print:text-black">
                      {index + 1}
                    </span>
                    <div className="flex-1 pt-1">
                      <p className="text-white print:text-black text-xl font-medium leading-relaxed mb-6">
                        {question.questionText}
                      </p>
                      
                      {question.image && (
                        <div className="mb-6">
                          <img
                            src={`http://localhost:3000${question.image}`}
                            alt="Visual Aid"
                            className="rounded-2xl border border-zinc-800 print:border-gray-300 max-h-[400px] object-contain shadow-xl"
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                        </div>
                      )}

                      {/* Options Grid */}
                      <div className="grid md:grid-cols-2 gap-4">
                        {question.options?.map((option, optIndex) => {
                          const isCorrect = option === question.correctAnswer;
                          return (
                            <div
                              key={optIndex}
                              className={`relative px-6 py-4 rounded-2xl border transition-all ${
                                showAnswers && isCorrect
                                  ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400 print:bg-gray-100 print:border-gray-800'
                                  : 'bg-zinc-950/40 border-zinc-800 text-zinc-400 print:bg-white print:border-gray-200 print:text-black'
                              }`}
                            >
                              <div className="flex items-center gap-4">
                                <span className="text-xs font-bold opacity-30">
                                  {String.fromCharCode(65 + optIndex)}
                                </span>
                                <span className="flex-1">{option}</span>
                                {showAnswers && isCorrect && (
                                  <span className="text-xs font-black uppercase text-emerald-500 print:text-black">✓ Correct</span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 text-zinc-600">No questions mapped to this exam.</div>
            )}
          </div>

          {/* Professional Footer */}
          <footer className="mt-20 pt-10 border-t border-zinc-800 print:border-gray-300 text-center">
            <p className="text-zinc-500 print:text-gray-400 font-bold uppercase tracking-widest text-xs">End of Examination</p>
            <p className="text-zinc-600 print:text-gray-400 text-[10px] mt-2 italic">Copyright © {new Date().getFullYear()} ExamGen randomization logic.</p>
          </footer>
        </motion.div>
      </div>
    </div>
  );
};

export default ExamDetail;