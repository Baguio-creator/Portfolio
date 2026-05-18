import { motion } from 'motion/react';
import { User, Target, Zap, Clock } from 'lucide-react';

const values = [
  {
    icon: <Zap className="text-yellow-500" />,
    title: "Efficiency",
    desc: "Modernizing workflows and automating tasks to save valuable time."
  },
  {
    icon: <Target className="text-red-500" />,
    title: "Practicality",
    desc: "Creating real-world solutions that provide measurable value."
  },
  {
    icon: <Clock className="text-aero-blue" />,
    title: "Rapid Growth",
    desc: "Quick learner committed to mastering new technologies every day."
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-100 text-blue-600 text-xs font-bold uppercase tracking-widest mb-4">
              <User size={14} />
              About Me
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-800 mb-6 leading-tight">
              Crafting Digital <br />
              <span className="text-aero-blue">Experiences</span> That Matter
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              I am a frontend developer and content creator passionate about building creative, useful, and modern digital experiences. 
              Currently, I am focused on exploring how AI-powered tools can improve productivity, creativity, and business efficiency.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              I adapt quickly, research efficiently, and aim to create solutions that save businesses time, reduce unnecessary costs, 
              improve organization, and modernize workflows. I value creativity, innovation, and practical problem-solving.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-8 rounded-3xl relative overflow-hidden group hover:scale-[1.02] transition-transform"
              >
                <div className="absolute top-0 left-0 w-full h-1/2 bg-white/10 group-hover:bg-white/20 transition-colors pointer-events-none" />
                <div className="w-12 h-12 rounded-2xl bg-white shadow-inner flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="font-display font-semibold text-xl text-slate-800 mb-3">{value.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
            
            {/* Call to action card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-gradient-to-br from-blue-500 to-aero-blue p-8 rounded-3xl text-white shadow-lg shadow-blue-500/20 relative overflow-hidden group hover:scale-[1.02] transition-transform"
            >
               <div className="absolute top-0 left-0 w-full h-full glossy-gradient opacity-50" />
               <h3 className="font-display font-semibold text-xl mb-4 relative z-10">Let's Work Together</h3>
               <p className="text-blue-50 text-sm leading-relaxed mb-6 relative z-10">
                 Always looking for opportunities to grow through real-world projects and collaboration.
               </p>
               <a href="#contact" className="inline-flex items-center gap-2 px-5 py-2 bg-white text-blue-600 rounded-full font-bold text-sm relative z-10 hover:bg-blue-50 transition-colors shadow-lg">
                 Get in touch
               </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
