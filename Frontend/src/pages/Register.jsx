import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/axiosConfig';
import { motion } from 'framer-motion';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState('register'); // 'register' or 'verify'
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);
        try {
            const res = await api.post('/auth/register', formData);
            if (res.status === 201 || res.status === 200) {
                setSuccess("OTP sent to your email. Please check and verify.");
                setStep('verify');
            }
        } catch (err) {
            setError(err.response?.data?.msg || "Registration Failed");
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);
        try {
            const res = await api.post('/auth/verify-email-otp', {
                email: formData.email,
                otp: otp
            });
            if (res.status === 200) {
                setSuccess("Email verified successfully! Redirecting to login...");
                setTimeout(() => { navigate('/login'); }, 2000);
            }
        } catch (err) {
            setError(err.response?.data?.msg || "OTP verification failed");
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = async () => {
        setError('');
        setSuccess('');
        setLoading(true);
        try {
            const res = await api.post('/auth/resend-verification-otp', {
                email: formData.email
            });
            if (res.status === 200) {
                setSuccess("OTP resent to your email");
            }
        } catch (err) {
            setError(err.response?.data?.msg || "Failed to resend OTP");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#09090b] px-4 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full space-y-8 bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 p-10 rounded-[2.5rem] shadow-2xl relative z-10"
            >
                {step === 'register' ? (
                    <>
                        <div>
                            <h2 className="text-center text-3xl font-black text-white tracking-tight">Create Account</h2>
                            <p className="mt-2 text-center text-zinc-500 text-sm">Join the next generation of educators</p>
                        </div>

                        <form className="mt-8 space-y-5" onSubmit={handleRegister}>
                            <div className="space-y-4">
                                <input 
                                    type="text" 
                                    placeholder="Full Name" 
                                    required 
                                    disabled={loading}
                                    className="rounded-2xl block w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 text-white placeholder-zinc-600 focus:ring-2 focus:ring-blue-500/40 outline-none transition-all disabled:opacity-50"
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                                />
                                <input 
                                    type="email" 
                                    placeholder="Email address" 
                                    required 
                                    disabled={loading}
                                    className="rounded-2xl block w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 text-white placeholder-zinc-600 focus:ring-2 focus:ring-blue-500/40 outline-none transition-all disabled:opacity-50"
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                                />
                                <input 
                                    type="password" 
                                    placeholder="Password" 
                                    required 
                                    disabled={loading}
                                    className="rounded-2xl block w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 text-white placeholder-zinc-600 focus:ring-2 focus:ring-blue-500/40 outline-none transition-all disabled:opacity-50"
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })} 
                                />
                            </div>

                            {error && <div className="text-rose-500 text-sm text-center bg-rose-500/10 py-2 rounded-xl border border-rose-500/20">{error}</div>}
                            {success && <div className="text-emerald-500 text-sm text-center bg-emerald-500/10 py-2 rounded-xl border border-emerald-500/20">{success}</div>}

                            <button 
                                type="submit" 
                                disabled={loading}
                                className="w-full py-4 text-white font-bold bg-blue-600 rounded-2xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Sending OTP...' : 'Create Account'}
                            </button>
                        </form>

                        <p className="text-center text-sm text-zinc-500">
                            Already have an account? <Link to="/login" className="text-blue-500 hover:underline font-bold">Login here</Link>
                        </p>
                    </>
                ) : (
                    <>
                        <div>
                            <h2 className="text-center text-3xl font-black text-white tracking-tight">Verify Email</h2>
                            <p className="mt-2 text-center text-zinc-500 text-sm">Enter the OTP sent to {formData.email}</p>
                        </div>

                        <form className="mt-8 space-y-5" onSubmit={handleVerifyOTP}>
                            <div className="space-y-4">
                                <input 
                                    type="text" 
                                    placeholder="Enter 6-digit OTP" 
                                    required 
                                    maxLength="6"
                                    disabled={loading}
                                    value={otp}
                                    className="rounded-2xl block w-full px-5 py-4 bg-zinc-950/50 border border-zinc-800 text-white placeholder-zinc-600 focus:ring-2 focus:ring-blue-500/40 outline-none transition-all text-center text-2xl tracking-widest font-bold disabled:opacity-50"
                                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))} 
                                />
                            </div>

                            {error && <div className="text-rose-500 text-sm text-center bg-rose-500/10 py-2 rounded-xl border border-rose-500/20">{error}</div>}
                            {success && <div className="text-emerald-500 text-sm text-center bg-emerald-500/10 py-2 rounded-xl border border-emerald-500/20">{success}</div>}

                            <button 
                                type="submit" 
                                disabled={loading || otp.length !== 6}
                                className="w-full py-4 text-white font-bold bg-blue-600 rounded-2xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Verifying...' : 'Verify OTP'}
                            </button>

                            <div className="flex items-center justify-between text-sm">
                                <button
                                    type="button"
                                    onClick={() => setStep('register')}
                                    className="text-zinc-400 hover:text-white transition-colors"
                                >
                                    ← Back
                                </button>
                                <button
                                    type="button"
                                    onClick={handleResendOTP}
                                    disabled={loading}
                                    className="text-blue-500 hover:text-blue-400 transition-colors disabled:opacity-50"
                                >
                                    Resend OTP
                                </button>
                            </div>
                        </form>
                    </>
                )}
            </motion.div>
        </div>
    );
};

export default Register;