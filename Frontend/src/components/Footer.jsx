import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { name: 'Dashboard', path: '/dashboard' },
      { name: 'Questions', path: '/questions' },
      { name: 'Generate Exam', path: '/generate' },
      { name: 'Pricing', path: '/pricing' },
    ],
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Careers', path: '#' },
      { name: 'Privacy Policy', path: '#' },
      { name: 'Terms of Service', path: '#' },
    ],
    social: [
      { name: 'Twitter', path: '#', icon: '🐦' },
      { name: 'GitHub', path: '#', icon: '💻' },
      { name: 'LinkedIn', path: '#', icon: '💼' },
    ]
  };

  return (
    <footer className="bg-[#09090b] pt-16 pb-8 border-t border-zinc-900 relative">
      {/* Subtle top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-linear-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-12">

          {/* Brand Column */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white group-hover:rotate-12 transition-transform">
                E
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Exam<span className="text-blue-500">Gen</span>
              </span>
            </Link>
            <p className="text-zinc-500 text-sm max-w-xs leading-relaxed mb-6">
              Empowering educators with AI-driven randomization and professional exam generation tools.
              Build better assessments in minutes.
            </p>
            <div className="flex gap-4">
              {footerLinks.social.map((link) => (
                <a
                  key={link.name}
                  href={link.path}
                  className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-lg hover:border-blue-500/50 hover:bg-zinc-800 transition-all"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Product</h4>
            <ul className="space-y-4">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-zinc-500 hover:text-blue-400 text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Company</h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-zinc-500 hover:text-blue-400 text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Stats */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Status</h4>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs text-zinc-300 font-medium">All Systems Operational</span>
              </div>
              <p className="text-[10px] text-zinc-600 uppercase font-black">Latest Update: Dec 2025</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-center items-center gap-4">
          <p className="text-zinc-600 text-xs font-medium">
            © {currentYear} ExamGen Inc. Built for professional educators.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;