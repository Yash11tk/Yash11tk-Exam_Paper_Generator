import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axiosConfig';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.token, res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.msg || "Invalid Credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] px-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8 bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 p-10 rounded-3xl shadow-2xl relative z-10"
      >
        <div>
          <h2 className="text-center text-3xl font-black text-white tracking-tight">Welcome Back</h2>
          <p className="mt-2 text-center text-zinc-500 text-sm">Enter your credentials to access your bank</p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleLogin}>
          <div className="space-y-4">
            <div className="relative group">
               <input 
                type="email" 
                placeholder="Email address" 
                required 
                className="rounded-2xl block w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 text-white placeholder-zinc-600 focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 outline-none transition-all" 
                onChange={(e) => setEmail(e.target.value)} 
              />
            </div>
            <div className="relative group">
              <input 
                type="password" 
                placeholder="Password" 
                required 
                className="rounded-2xl block w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 text-white placeholder-zinc-600 focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500/40 outline-none transition-all" 
                onChange={(e) => setPassword(e.target.value)} 
              />
            </div>
          </div>

          <div className="flex items-center justify-end">
            <Link to="/forgot-password" size="sm" className="text-sm text-blue-500 hover:text-blue-400 font-medium">Forgot password?</Link>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-rose-500 text-sm text-center bg-rose-500/10 py-2 rounded-lg border border-rose-500/20">
              {error}
            </motion.div>
          )}

          <button 
            type="submit" 
            className="w-full py-4 px-4 text-white font-bold bg-blue-600 rounded-2xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98]"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-sm text-zinc-500">
          Don't have an account? <Link to="/register" className="text-blue-500 hover:underline font-bold">Sign up free</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;