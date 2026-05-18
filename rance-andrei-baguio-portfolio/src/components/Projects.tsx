import { motion } from 'motion/react';
import { ExternalLink, Clock, Drum, Search, Calculator, LayoutGrid } from 'lucide-react';

const projects = [
  {
    title: "Analogue Clock",
    desc: "A real-time analog clock built using JavaScript, HTML, and CSS.",
    icon: <Clock className="text-blue-500" />,
    tags: ["JavaScript", "HTML", "CSS"],
    color: "from-blue-400 to-blue-600"
  },
  {
    title: "Drum Kit",
    desc: "An interactive drum kit web app with keyboard controls and sound effects.",
    icon: <Drum className="text-purple-500" />,
    tags: ["JavaScript", "DOM", "Audio"],
    color: "from-purple-400 to-purple-600"
  },
  {
    title: "AJAX Type Ahead",
    desc: "A live search suggestion app using AJAX and dynamic filtering.",
    icon: <Search className="text-emerald-500" />,
    tags: ["AJAX", "JSON", "Fetch"],
    color: "from-emerald-400 to-emerald-600"
  },
  {
    title: "Calculator",
    desc: "A functional web calculator with responsive UI and interactive controls.",
    icon: <Calculator className="text-orange-500" />,
    tags: ["Logic", "UI/UX", "Math"],
    color: "from-orange-400 to-orange-600"
  },
  {
    title: "Flex Panels Gallery",
    desc: "An animated image panel gallery using CSS flexbox transitions.",
    icon: <LayoutGrid className="text-pink-500" />,
    tags: ["Flexbox", "Animations", "UI"],
    color: "from-pink-400 to-pink-600"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-800 mb-4">Featured Work</h2>
            <p className="text-slate-500 max-w-lg">
              A collection of experiments and tools focused on interactive design and functional coding.
            </p>
          </motion.div>
          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <a href="https://github.com/Baguio-creator" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-aero-blue font-bold px-6 py-3 rounded-full border border-blue-100 glass-card hover:bg-white transition-all shadow-sm">
              View GitHub <ExternalLink size={16} />
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group glass-card rounded-[2.5rem] overflow-hidden flex flex-col hover:translate-y-[-8px] transition-all duration-500"
            >
              <div className={`h-48 bg-gradient-to-br ${project.color} relative overflow-hidden flex items-center justify-center`}>
                <div className="absolute top-0 left-0 w-full h-full glossy-gradient opacity-60" />
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="w-20 h-20 bg-white/90 backdrop-blur-md rounded-3xl shadow-xl flex items-center justify-center relative z-10"
                >
                  {project.icon}
                </motion.div>
                
                {/* Decorative bubbles in background of project card */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-xl" />
                <div className="absolute -top-10 -left-10 w-24 h-24 bg-white/20 rounded-full blur-xl" />
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 py-0.5 rounded border border-slate-100">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-display font-bold text-2xl text-slate-800 mb-3 group-hover:text-aero-blue transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {project.desc}
                </p>
                <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                  <button className="text-slate-700 font-bold text-sm flex items-center gap-2 hover:text-aero-blue transition-colors">
                    Preview <ExternalLink size={16} />
                  </button>
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
                     <LayoutGrid size={14} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          
          {/* Static card for "More coming soon" */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="rounded-[2.5rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center group hover:bg-white/40 transition-all"
          >
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-4 group-hover:scale-110 transition-transform">
               <LayoutGrid size={24} />
            </div>
            <h3 className="font-display font-bold text-xl text-slate-400">More Projects</h3>
            <p className="text-slate-400 text-sm mt-2">Currently developing more creative solutions.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
