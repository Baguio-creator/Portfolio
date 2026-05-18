import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, ArrowUpRight } from 'lucide-react';

const socialLinks = [
  {
    name: "Email",
    value: "rance.baguio@gmail.com",
    href: "mailto:rance.baguio@gmail.com",
    icon: <Mail className="text-blue-500" />,
    color: "bg-blue-50 text-blue-600"
  },
  {
    name: "GitHub",
    value: "Baguio-creator",
    href: "https://github.com/Baguio-creator",
    icon: <Github className="text-slate-800" />,
    color: "bg-slate-100 text-slate-800"
  },
  {
    name: "LinkedIn",
    value: "Rance Andrei Baguio",
    href: "https://linkedin.com/in/rance-andrei-baguio",
    icon: <Linkedin className="text-blue-700" />,
    color: "bg-blue-100 text-blue-700"
  }
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="glass-card rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-500/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-800 mb-6 leading-tight">
                Let's <span className="text-aero-blue underline decoration-blue-200 underline-offset-8">elevate</span> your <br /> business together.
              </h2>
              <p className="text-slate-600 text-lg mb-12 max-w-md leading-relaxed">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>

              <div className="flex flex-col gap-6">
                {socialLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className={`w-12 h-12 rounded-2xl ${link.color} flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm`}>
                      {link.icon}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">{link.name}</div>
                      <div className="text-slate-700 font-medium group-hover:text-aero-blue transition-colors flex items-center gap-1">
                         {link.value}
                         <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/40 backdrop-blur-xl border border-white/60 p-8 rounded-[2rem] shadow-inner"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Name</label>
                    <input type="text" placeholder="John Doe" className="w-full px-5 py-4 bg-white/50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-aero-blue/50 transition-all font-medium text-slate-700" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email</label>
                    <input type="email" placeholder="john@example.com" className="w-full px-5 py-4 bg-white/50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-aero-blue/50 transition-all font-medium text-slate-700" />
                  </div>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Message</label>
                    <textarea placeholder="How can I help you?" rows={4} className="w-full px-5 py-4 bg-white/50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-aero-blue/50 transition-all font-medium text-slate-700 resize-none"></textarea>
                </div>
                <button className="aero-btn w-full py-5 text-lg flex items-center justify-center gap-2 group">
                  Send Message
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
      
      <footer className="mt-24 py-12 border-t border-slate-200/50 container mx-auto px-6 text-center">
         <p className="text-slate-400 text-sm font-medium">
           &copy; {new Date().getFullYear()} Rance Andrei Baguio. Built with Passion & Creativity.
         </p>
         <div className="flex items-center justify-center gap-6 mt-6">
            <a href="#" className="text-slate-400 hover:text-aero-blue transition-colors text-xs uppercase font-bold tracking-widest">Privacy</a>
            <a href="#" className="text-slate-400 hover:text-aero-blue transition-colors text-xs uppercase font-bold tracking-widest">Terms</a>
            <a href="#" className="text-slate-400 hover:text-aero-blue transition-colors text-xs uppercase font-bold tracking-widest">Cookies</a>
         </div>
      </footer>
    </section>
  );
}
