import React from 'react';
import { motion } from 'framer-motion';
import {
  Smartphone,
  Bot,
  FileCheck,
  BarChart3,
  Sparkles,
  CheckCircle2,
  Cpu,
} from 'lucide-react';
import { HIGHLIGHTS_DATA } from '../../data/portfolioData';

export const ExperienceHighlights: React.FC = () => {
  const getHighlightIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone':
        return Smartphone;
      case 'Bot':
        return Bot;
      case 'FileCheck':
        return FileCheck;
      case 'BarChart3':
        return BarChart3;
      default:
        return Cpu;
    }
  };

  return (
    <section id="highlights" className="py-24 relative z-10 overflow-hidden bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-semibold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Achievements</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Engineering <span className="gradient-text">Highlights & Capabilities</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Detailed breakdown of complex technical engineering feats, architectural patterns, and performance metrics solved across real-world environments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {HIGHLIGHTS_DATA.map((item, idx) => {
            const Icon = getHighlightIcon(item.icon);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="p-8 rounded-3xl bg-[#18181B] border border-white/10 hover:border-indigo-500/40 transition-all glass-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 text-indigo-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider">
                          {item.category}
                        </span>
                        <h3 className="text-lg font-bold text-white">{item.title}</h3>
                      </div>
                    </div>
                    {item.metrics && (
                      <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold shrink-0">
                        {item.metrics}
                      </div>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <div className="space-y-2 mb-6 p-4 rounded-2xl bg-[#09090B]/60 border border-white/5">
                    <div className="text-xs font-mono text-indigo-400 uppercase font-semibold mb-1">
                      Key Outcomes & Architecture:
                    </div>
                    {item.keyOutcomes.map((outcome, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-white/5 border border-white/10 text-slate-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
