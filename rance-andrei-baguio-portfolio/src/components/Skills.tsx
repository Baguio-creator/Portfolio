import { motion } from 'motion/react';
import { Code2, Palette, Briefcase, ChevronRight } from 'lucide-react';

const skills = {
  development: [
    "HTML", "CSS", "JavaScript", "Git & GitHub", "Frontend Development"
  ],
  creative: [
    "Video Editing", "Content Creation", "Visual Design Awareness"
  ],
  professional: [
    "Research", "Communication", "Medical Records Organization", 
    "File Digitization", "Data Confidentiality", "Electronic Health Records", 
    "Clinician Coordination"
  ]
};

const categoryData = [
  {
    id: 'development',
    title: 'Development',
    icon: <Code2 className="text-blue-500" />,
    color: 'bg-blue-500'
  },
  {
    id: 'creative',
    title: 'Creative',
    icon: <Palette className="text-purple-500" />,
    color: 'bg-purple-500'
  },
  {
    id: 'professional',
    title: 'Organizational',
    icon: <Briefcase className="text-emerald-500" />,
    color: 'bg-emerald-500'
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-white/20 backdrop-blur-sm relative">
      <div className="container mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl text-slate-800 mb-4">Skills & Expertise</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            A diverse toolkit combining technical development, creative output, and professional organizational skills.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categoryData.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-[2rem] p-8 hover:shadow-2xl hover:shadow-blue-500/5 transition-all group"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-inner flex items-center justify-center group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="font-display font-bold text-2xl text-slate-800">{cat.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {skills[cat.id as keyof typeof skills].map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + si * 0.05 }}
                    className="px-4 py-2 bg-white/60 text-slate-700 text-sm font-medium rounded-full border border-slate-100 flex items-center gap-2 hover:bg-white transition-colors cursor-default"
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${cat.color}`} />
                    {skill}
                  </motion.span>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest pt-6 border-t border-slate-100">
                <ChevronRight size={14} className="text-blue-400" />
                Continuously Learning
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-1/2 left-0 -translate-x-1/2 w-64 h-64 bg-green-200/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 translate-x-1/2 w-96 h-96 bg-blue-200/10 rounded-full blur-3xl pointer-events-none" />
      </div>
    </section>
  );
}
