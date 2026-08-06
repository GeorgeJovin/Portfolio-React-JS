import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, CheckCircle2, ExternalLink } from 'lucide-react';
import { CERTIFICATES_DATA } from '../../data/portfolioData';

export const Certifications: React.FC = () => {
  return (
    <section id="certificates" className="py-24 relative z-10 overflow-hidden bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono font-semibold tracking-wide uppercase">
            <Award className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Professional <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Industry-recognized cloud and computer science certifications validating core engineering competencies.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {CERTIFICATES_DATA.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="group p-6 rounded-3xl bg-[#18181B] border border-white/10 hover:border-indigo-500/50 transition-all flex flex-col justify-between glass-card relative overflow-hidden"
            >
              <div
                className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${cert.badgeBg} blur-2xl group-hover:scale-125 transition-transform pointer-events-none`}
              />

              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 group-hover:scale-110 transition-transform">
                    <ShieldCheck className="w-6 h-6 text-cyan-400" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono font-semibold">
                    {cert.credentialId}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                  {cert.title}
                </h3>
                <div className="text-xs font-mono text-cyan-400 mb-6 font-semibold">
                  Issuer: {cert.issuer}
                </div>

                <div className="space-y-2 pt-4 border-t border-white/10">
                  <div className="text-[11px] font-mono uppercase text-slate-400 font-semibold mb-2">
                    Verified Competencies:
                  </div>
                  {cert.skillsCovered.map((skill, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Authenticated
                </span>
                <span className="text-slate-500 group-hover:text-slate-300 transition-colors flex items-center gap-1">
                  Official Record <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
