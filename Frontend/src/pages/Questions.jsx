import React, { useState, useEffect } from 'react';
import api from '../utils/axiosConfig';
import { motion, AnimatePresence } from 'framer-motion';

const Questions = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    questionText: '',
    options: ['', '', '', ''],
    correctAnswer: '',
    subject: '',
    difficulty: 'Medium'
  });
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [filterSubject, setFilterSubject] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('All');

  useEffect(() => {
    fetchQuestions();
  }, [filterSubject, filterDifficulty]);

  const fetchQuestions = async () => {
    try {
      const params = {};
      if (filterSubject) params.subject = filterSubject;
      if (filterDifficulty !== 'All') params.difficulty = filterDifficulty;
      const res = await api.get('/questions', { params });
      setQuestions(res.data);
    } catch (err) {
      console.error('Error fetching questions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.match('image.*')) return alert('Please select an image file');
      if (file.size > 5 * 1024 * 1024) return alert('Image size should be less than 5MB');
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('questionText', formData.questionText);
      formDataToSend.append('options', JSON.stringify(formData.options));
      formDataToSend.append('correctAnswer', formData.correctAnswer);
      formDataToSend.append('subject', formData.subject);
      formDataToSend.append('difficulty', formData.difficulty);
      if (selectedImage) formDataToSend.append('image', selectedImage);

      await api.post('/questions', formDataToSend);
      setShowForm(false);
      setFormData({ questionText: '', options: ['', '', '', ''], correctAnswer: '', subject: '', difficulty: 'Medium' });
      setSelectedImage(null);
      setImagePreview(null);
      fetchQuestions();
    } catch (err) {
      alert(err.response?.data?.msg || 'Failed to add question');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return;
    try {
      await api.delete(`/questions/${id}`);
      fetchQuestions();
    } catch (err) {
      alert('Failed to delete question');
    }
  };

  const subjects = [...new Set(questions.map(q => q.subject))];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Question Bank</h1>
            <p className="text-zinc-400 text-sm mt-1">Manage and organize your examination content</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className={`px-6 py-2.5 rounded-xl font-semibold transition-all flex items-center gap-2 ${
              showForm 
              ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700' 
              : 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-600/20'
            }`}
          >
            {showForm ? 'Close Form' : <><span className="text-xl">+</span> Add Question</>}
          </button>
        </div>

        {/* Filters Panel */}
        <div className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-2xl p-5 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Subject</label>
            <select
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
              className="w-full bg-zinc-800/50 border border-zinc-700 text-zinc-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500/40 outline-none transition-all"
            >
              <option value="">All Subjects</option>
              {subjects.map((s, i) => <option key={i} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Difficulty</label>
            <select
              value={filterDifficulty}
              onChange={(e) => setFilterDifficulty(e.target.value)}
              className="w-full bg-zinc-800/50 border border-zinc-700 text-zinc-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500/40 outline-none transition-all"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>

        {/* Add Question Form with Animation */}
        <AnimatePresence>
          {showForm && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-8"
            >
              <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-zinc-400 mb-2">Question Text</label>
                      <textarea
                        required
                        value={formData.questionText}
                        onChange={(e) => setFormData({ ...formData, questionText: e.target.value })}
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/40 outline-none h-32 resize-none"
                        placeholder="Type your question here..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-zinc-400 mb-2">Attachment (Optional)</label>
                      <div className="border-2 border-dashed border-zinc-700 rounded-xl p-4 text-center hover:border-zinc-500 transition-colors relative">
                        <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                        {imagePreview ? (
                          <div className="relative inline-block">
                            <img src={imagePreview} alt="Preview" className="max-h-32 rounded-lg" />
                            <button type="button" onClick={() => {setSelectedImage(null); setImagePreview(null)}} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 text-xs">✕</button>
                          </div>
                        ) : (
                          <p className="text-zinc-500 text-sm italic">Click or drag to upload image</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    <label className="block text-sm font-medium text-zinc-400">Answer Options</label>
                    {formData.options.map((option, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <span className="w-6 text-zinc-600 font-bold">{String.fromCharCode(65 + index)}</span>
                        <input
                          type="text" required value={option}
                          onChange={(e) => {
                            const newOptions = [...formData.options];
                            newOptions[index] = e.target.value;
                            setFormData({ ...formData, options: newOptions });
                          }}
                          className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500/40 outline-none"
                          placeholder={`Option ${index + 1}`}
                        />
                      </div>
                    ))}
                    
                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-sm font-medium text-zinc-400 mb-2">Subject</label>
                        <input
                          type="text" required value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2 outline-none"
                          placeholder="e.g. Math"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-zinc-400 mb-2">Difficulty</label>
                        <select
                          value={formData.difficulty}
                          onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                          className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2 outline-none"
                        >
                          <option value="Easy">Easy</option>
                          <option value="Medium">Medium</option>
                          <option value="Hard">Hard</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800 flex flex-col md:flex-row gap-4 items-center">
                   <div className="flex-1 w-full">
                     <select
                        required value={formData.correctAnswer}
                        onChange={(e) => setFormData({ ...formData, correctAnswer: e.target.value })}
                        className="w-full bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-xl px-4 py-2.5 outline-none"
                      >
                        <option value="" className="bg-zinc-900">Select Correct Answer</option>
                        {formData.options.map((opt, i) => opt && <option key={i} value={opt} className="bg-zinc-900">{opt}</option>)}
                      </select>
                   </div>
                   <button type="submit" className="w-full md:w-48 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl transition-all">
                     Save Question
                   </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Questions List */}
        <div className="space-y-4">
          <h2 className="text-zinc-400 text-sm font-bold uppercase tracking-widest mb-4">
            Repository <span className="text-zinc-600 ml-2">({questions.length})</span>
          </h2>
          
          {questions.length === 0 ? (
            <div className="bg-zinc-900/30 border border-zinc-800 border-dashed rounded-2xl py-20 text-center text-zinc-500">
              No questions found. Start by adding one above.
            </div>
          ) : (
            questions.map((q, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                key={q._id} 
                className="group bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-all shadow-sm"
              >
                <div className="flex justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex gap-2 mb-3">
                      <span className="bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase px-2 py-1 rounded border border-blue-500/20">{q.subject}</span>
                      <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded border ${
                        q.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        q.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                        'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}>{q.difficulty}</span>
                    </div>
                    
                    <p className="text-white text-lg font-medium leading-relaxed mb-4">{q.questionText}</p>
                    
                    {q.image && (
                      <div className="mb-4 inline-block relative">
                        <img src={`http://localhost:3000${q.image}`} alt="Question" className="max-h-48 rounded-xl border border-zinc-800 shadow-lg" />
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {q.options.map((opt, i) => (
                        <div key={i} className={`px-4 py-2.5 rounded-xl text-sm border transition-all ${
                          opt === q.correctAnswer 
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 font-bold' 
                          : 'bg-zinc-800/30 border-zinc-800 text-zinc-400'
                        }`}>
                          <span className="opacity-40 mr-2">{String.fromCharCode(65 + i)}.</span> {opt}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <button onClick={() => handleDelete(q._id)} className="text-zinc-600 hover:text-rose-500 p-2 h-fit transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Questions;