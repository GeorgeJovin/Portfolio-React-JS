import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { EXPERIENCE_DATA } from '../../data/portfolioData';

export const ExperienceTimeline: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>('mindgraph-ft');

  return (
    <section id="experience" className="py-24 relative z-10 overflow-hidden bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono font-semibold tracking-wide uppercase">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Journey</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Professional <span className="gradient-text">Experience Timeline</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Demonstrated track record of delivering enterprise-grade frontend applications, mobile platforms, and AI-enabled software solutions.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-500 -translate-x-1/2 opacity-40" />

          <div className="space-y-12">
            {EXPERIENCE_DATA.map((exp, index) => {
              const isEven = index % 2 === 0;
              const isExpanded = expandedId === exp.id;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-0 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-[#09090B] border-2 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)] text-indigo-400">
                    {exp.isCurrent ? (
                      <Sparkles className="w-4 h-4 text-cyan-300 animate-spin" style={{ animationDuration: '6s' }} />
                    ) : (
                      <Briefcase className="w-4 h-4" />
                    )}
                  </div>

                  <div className="hidden md:block w-1/2" />

                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-10' : 'md:pl-10'}`}>
                    <div
                      onClick={() => setExpandedId(isExpanded ? '' : exp.id)}
                      className={`group p-6 rounded-2xl bg-[#18181B] border transition-all cursor-pointer ${
                        isExpanded
                          ? 'border-indigo-500/60 shadow-[0_8px_30px_rgba(99,102,241,0.2)] bg-[#18181B]/95'
                          : 'border-white/10 hover:border-indigo-500/30'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-semibold">
                          {exp.type}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors flex items-center justify-between">
                        <span>{exp.role}</span>
                        <ChevronRight
                          className={`w-5 h-5 text-indigo-400 transition-transform ${
                            isExpanded ? 'rotate-90' : ''
                          }`}
                        />
                      </h3>
                      <div className="text-sm font-semibold text-slate-300 flex items-center gap-2 mt-1 mb-3">
                        <span className="text-cyan-400">{exp.company}</span>
                        <span className="text-slate-600">•</span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-500" />
                          {exp.location}
                        </span>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="space-y-2 pt-3 border-t border-white/10 mb-4"
                        >
                          <div className="text-xs font-mono text-indigo-400 uppercase font-semibold">
                            Key Deliverables & Engineering Impact:
                          </div>
                          {exp.achievements.map((ach, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{ach}</span>
                            </div>
                          ))}
                        </motion.div>
                      )}

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {exp.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-white/5 border border-white/10 text-slate-300 group-hover:border-indigo-500/30 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
