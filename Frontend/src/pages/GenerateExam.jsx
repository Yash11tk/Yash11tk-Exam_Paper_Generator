import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/axiosConfig';
import { motion } from 'framer-motion';

const GenerateExam = () => {
  const [formData, setFormData] = useState({
    examTitle: '',
    description: '',
    subject: '',
    totalQuestions: 10,
    difficulty: 'All'
  });
  const [subjects, setSubjects] = useState([]);
  const [availableQuestions, setAvailableQuestions] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSubjects();
  }, []);

  useEffect(() => {
    if (formData.subject) {
      checkAvailableQuestions();
    }
  }, [formData.subject, formData.difficulty]);

  const fetchSubjects = async () => {
    try {
      const res = await api.get('/questions');
      const uniqueSubjects = [...new Set(res.data.map(q => q.subject))];
      setSubjects(uniqueSubjects);
    } catch (err) {
      console.error('Error fetching subjects:', err);
    }
  };

  const checkAvailableQuestions = async () => {
    try {
      const params = { subject: formData.subject };
      if (formData.difficulty !== 'All') {
        params.difficulty = formData.difficulty;
      }
      const res = await api.get('/questions', { params });
      setAvailableQuestions(res.data.length);
    } catch (err) {
      console.error('Error checking questions:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (availableQuestions < formData.totalQuestions) return;

    setLoading(true);
    try {
      const res = await api.post('/exams/generate', formData);
      navigate(`/exams/${res.data._id}`);
    } catch (err) {
      alert(err.response?.data?.msg || 'Failed to generate exam');
    } finally {
      setLoading(false);
    }
  };

  const isInsufficient = formData.subject && availableQuestions < formData.totalQuestions;

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 py-12 px-4 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-blue-600/10 blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-3">Generate Exam</h1>
          <p className="text-zinc-400">Configure your parameters and let our engine do the rest.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Title Section */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-zinc-400 mb-2 uppercase tracking-wider">Exam Title</label>
                <input
                  type="text"
                  required
                  value={formData.examTitle}
                  onChange={(e) => setFormData({ ...formData, examTitle: e.target.value })}
                  placeholder="e.g., Quantum Physics Final"
                  className="w-full bg-zinc-800/50 border border-zinc-700 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition-all placeholder:text-zinc-600"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-zinc-400 mb-2 uppercase tracking-wider">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Add instructions for students..."
                  rows="2"
                  className="w-full bg-zinc-800/50 border border-zinc-700 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition-all placeholder:text-zinc-600 resize-none"
                />
              </div>
            </div>

            {/* Configuration Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-zinc-400 uppercase tracking-wider">Subject</label>
                <select
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-zinc-800/50 border border-zinc-700 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-blue-500/50 outline-none appearance-none cursor-pointer transition-all"
                >
                  <option value="" className="bg-zinc-900">Select Subject</option>
                  {subjects.map((subject, index) => (
                    <option key={index} value={subject} className="bg-zinc-900">{subject}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-zinc-400 uppercase tracking-wider">Difficulty</label>
                <select
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                  className="w-full bg-zinc-800/50 border border-zinc-700 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-blue-500/50 outline-none appearance-none cursor-pointer transition-all"
                >
                  <option value="All" className="bg-zinc-900">Mix (All)</option>
                  <option value="Easy" className="bg-zinc-900">Easy</option>
                  <option value="Medium" className="bg-zinc-900">Medium</option>
                  <option value="Hard" className="bg-zinc-900">Hard</option>
                </select>
              </div>
            </div>

            {/* Questions Quantity Slider/Input */}
            <div className="bg-zinc-950/50 rounded-2xl p-6 border border-zinc-800">
              <div className="flex justify-between items-end mb-4">
                <label className="block text-sm font-semibold text-zinc-400 uppercase tracking-wider">Questions Count</label>
                <span className={`text-2xl font-black ${isInsufficient ? 'text-rose-500' : 'text-blue-500'}`}>
                  {formData.totalQuestions}
                </span>
              </div>
              <input
                type="number"
                required
                min="1"
                value={formData.totalQuestions}
                onChange={(e) => setFormData({ ...formData, totalQuestions: parseInt(e.target.value) || 0 })}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white mb-4 outline-none focus:border-blue-500"
              />
              
              {formData.subject && (
                <div className="flex items-center gap-3 mt-4">
                  <div className="flex-1 bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((availableQuestions / formData.totalQuestions) * 100, 100)}%` }}
                      className={`h-full transition-colors ${isInsufficient ? 'bg-rose-500' : 'bg-emerald-500'}`}
                    />
                  </div>
                  <span className="text-xs font-bold text-zinc-500">
                    {availableQuestions} Available
                  </span>
                </div>
              )}
            </div>

            {/* Error Message */}
            {isInsufficient && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-rose-500/10 border border-rose-500/20 rounded-2xl p-4 flex gap-3 items-center"
              >
                <span className="text-rose-500 text-xl">⚠️</span>
                <p className="text-rose-200 text-sm">
                  Insufficient question bank. Please reduce count or add more <strong>{formData.subject}</strong> questions.
                </p>
              </motion.div>
            )}

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                type="submit"
                disabled={loading || isInsufficient}
                className="flex-1 bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-500 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98]"
              >
                {loading ? 'Initializing Engine...' : '⚡ Generate Exam'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/questions')}
                className="px-8 py-4 bg-zinc-800/50 text-zinc-300 font-bold rounded-2xl hover:bg-zinc-800 transition-all border border-zinc-700"
              >
                Question Bank
              </button>
            </div>
          </form>
        </motion.div>

        {/* How it works info */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm"
        >
          <div className="bg-zinc-900/30 border border-zinc-800 p-5 rounded-2xl">
            <h4 className="text-blue-400 font-bold mb-2">Automated Shuffle</h4>
            <p className="text-zinc-500 leading-relaxed">Our engine uses a random seed to ensure no two generated exams are identical in question order.</p>
          </div>
          <div className="bg-zinc-900/30 border border-zinc-800 p-5 rounded-2xl">
            <h4 className="text-emerald-400 font-bold mb-2">Instant Save</h4>
            <p className="text-zinc-500 leading-relaxed">Generated exams are instantly archived and can be shared or printed as professional PDF documents.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default GenerateExam;