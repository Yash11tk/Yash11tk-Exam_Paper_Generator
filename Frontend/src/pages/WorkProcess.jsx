import { motion } from 'framer-motion';
    
const WorkProcess = () => {
    const steps = [
      {
        number: '01',
        title: 'Build Your Bank',
        desc: 'Upload or manually add questions to your secure encrypted repository.',
        icon: '📁'
      },
      {
        number: '02',
        title: 'Set Parameters',
        desc: 'Choose subject, difficulty levels, and the number of questions needed.',
        icon: '⚙️'
      },
      {
        number: '03',
        title: 'Instant Generation',
        desc: 'Our engine shuffles and selects unique questions to ensure fairness.',
        icon: '⚡'
      },
      {
        number: '04',
        title: 'Export & Print',
        desc: 'Get professional PDF papers ready for distribution in one click.',
        icon: '📄'
      }
    ];
  
    return (
      <section className="py-24 bg-[#09090b] border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4">The Workflow</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white">How it works</h3>
          </div>
  
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative group p-8 bg-zinc-900/40 border border-zinc-800 rounded-3xl hover:bg-zinc-800/60 transition-all duration-300"
              >
                <div className="text-5xl font-black text-zinc-800 group-hover:text-blue-600/20 transition-colors absolute top-4 right-6 leading-none">
                  {step.number}
                </div>
                
                <div className="text-3xl mb-6 bg-zinc-800 w-14 h-14 flex items-center justify-center rounded-2xl border border-zinc-700">
                  {step.icon}
                </div>
                
                <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  };
  
  export default WorkProcess;