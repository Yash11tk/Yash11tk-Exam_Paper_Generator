import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="py-24 bg-[#09090b] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          {/* Left Side: Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4">Our Mission</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Reimagining Assessment for the <span className="text-zinc-500">Modern Educator.</span>
            </h3>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              ExamGen was born out of a simple observation: teachers spend more time formatting and selecting questions than actually teaching. We built a logic-driven engine that handles the heavy lifting of randomization, difficulty balancing, and PDF generation.
            </p>
            
            <div className="grid grid-cols-2 gap-8 border-t border-zinc-800 pt-8">
              <div>
                <h4 className="text-white font-bold text-2xl mb-1">90%</h4>
                <p className="text-zinc-500 text-sm">Reduction in manual prep time</p>
              </div>
              <div>
                <h4 className="text-white font-bold text-2xl mb-1">100%</h4>
                <p className="text-zinc-500 text-sm">Randomized & Unbiased</p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Visual Element */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-12 lg:mt-0 relative"
          >
            <div className="absolute inset-0 bg-blue-600/20 blur-[100px] rounded-full" />
            <div className="relative bg-zinc-900 border border-zinc-800 p-2 rounded-[2.5rem] shadow-2xl overflow-hidden">
                <div className="bg-[#09090b] rounded-[2rem] p-8">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center">
                            <span className="text-blue-500">🎯</span>
                        </div>
                        <div>
                            <p className="text-white font-bold">Accuracy Driven</p>
                            <p className="text-zinc-500 text-xs">Proprietary Randomization Logic</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                            <motion.div initial={{width: 0}} whileInView={{width: '100%'}} transition={{duration: 1.5}} className="h-full bg-blue-600" />
                        </div>
                        <div className="h-2 w-[80%] bg-zinc-800 rounded-full overflow-hidden">
                            <motion.div initial={{width: 0}} whileInView={{width: '80%'}} transition={{duration: 1.5, delay: 0.2}} className="h-full bg-indigo-600" />
                        </div>
                        <div className="h-2 w-[60%] bg-zinc-800 rounded-full overflow-hidden">
                            <motion.div initial={{width: 0}} whileInView={{width: '60%'}} transition={{duration: 1.5, delay: 0.4}} className="h-full bg-purple-600" />
                        </div>
                    </div>
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;