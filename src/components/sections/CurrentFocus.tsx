import React from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Server,
  Sparkles,
  Cloud,
  Zap,
  TrendingUp,
  Tag,
} from 'lucide-react';
import { FOCUS_DATA } from '../../data/portfolioData';

export const CurrentFocus: React.FC = () => {
  const getFocusIcon = (iconName: string) => {
    switch (iconName) {
      case 'Server':
        return Server;
      case 'Sparkles':
        return Sparkles;
      case 'Cloud':
        return Cloud;
      case 'Zap':
        return Zap;
      default:
        return Compass;
    }
  };

  return (
    <section id="focus" className="py-24 relative z-10 overflow-hidden bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono font-semibold tracking-wide uppercase">
            <Compass className="w-3.5 h-3.5" />
            <span>Continuous Learning</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Current <span className="gradient-text">Engineering Focus</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Active technical domains, architectural explorations, and modern paradigms I am mastering to remain at the forefront of software engineering.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {FOCUS_DATA.map((focus, idx) => {
            const Icon = getFocusIcon(focus.icon);

            return (
              <motion.div
                key={focus.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="group p-8 rounded-3xl bg-[#18181B] border border-white/10 hover:border-indigo-500/50 transition-all glass-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono font-semibold">
                      <TrendingUp className="w-3 h-3 text-cyan-400" />
                      {focus.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                    {focus.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {focus.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2">
                  {focus.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-3 py-1 text-xs font-mono rounded-lg bg-indigo-500/5 border border-indigo-500/20 text-indigo-300"
                    >
                      <Tag className="w-3 h-3 text-cyan-400" />
                      {tag}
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
