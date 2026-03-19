import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const plans = [
    {
      name: 'Free',
      price: '₹0',
      description: 'Perfect for trying out our engine.',
      features: ['Up to 4 Exam Papers', 'Standard Randomization', 'Email Support', 'PDF Export'],
      buttonText: 'Get Started',
      link: '/register',
      highlight: false
    },
    {
      name: 'Standard',
      price: '₹200',
      description: 'Ideal for individual teachers and tutors.',
      features: ['Up to 100 Exam Papers', 'Advanced Logic Shuffling', 'Priority Support', 'Custom Branding', 'Image Uploads'],
      buttonText: 'Go Standard',
      link: '/register',
      highlight: true
    },
    {
      name: 'Custom',
      price: 'Contact',
      description: 'For schools and large institutions.',
      features: ['Unlimited Exam Papers', 'Multi-user Access', 'API Integration', 'Dedicated Manager', 'Custom Templates'],
      buttonText: 'Contact Sales',
      link: '/contact',
      highlight: false
    }
  ];

  return (
    <section className="py-24 bg-[#09090b] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4">Pricing Plans</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Ready to automate your <span className="text-zinc-500">exams?</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative flex flex-col p-8 rounded-[2.5rem] border transition-all duration-500 ${
                plan.highlight 
                ? 'bg-zinc-900 border-blue-500/50 shadow-[0_20px_50px_rgba(37,99,235,0.1)] scale-105 z-20' 
                : 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-700 z-10'
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                  Most Popular
                </span>
              )}

              <div className="mb-8">
                <h4 className="text-zinc-400 font-bold uppercase tracking-widest text-xs mb-2">{plan.name}</h4>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black text-white">{plan.price}</span>
                  {plan.name === 'Standard' && <span className="text-zinc-500 font-medium">/one-time</span>}
                </div>
                <p className="mt-4 text-zinc-500 text-sm leading-relaxed">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-zinc-300">
                    <span className="flex-none w-5 h-5 rounded-full bg-blue-500/10 flex items-center justify-center text-[10px] text-blue-500 border border-blue-500/20">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                to={plan.link}
                className={`w-full py-4 rounded-2xl font-bold text-center transition-all ${
                  plan.highlight
                  ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-600/20'
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700 border border-zinc-700'
                }`}
              >
                {plan.buttonText}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;