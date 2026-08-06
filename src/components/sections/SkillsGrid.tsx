import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Layout,
  Server,
  Database,
  Cloud,
  Wrench,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';

export const SkillsGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...SKILL_CATEGORIES.map((cat) => cat.title)];

  const getCategoryIcon = (title: string) => {
    switch (title) {
      case 'Frontend Architecture':
        return Layout;
      case 'Backend & Systems':
        return Server;
      case 'Database Systems':
        return Database;
      case 'Cloud & DevOps':
        return Cloud;
      case 'Developer Tools':
        return Wrench;
      default:
        return Code;
    }
  };

  const filteredCategories =
    activeCategory === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.title === activeCategory);

  return (
    <section id="skills" className="py-24 relative z-10 overflow-hidden bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-semibold tracking-wide uppercase">
            <Code className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Engineering <span className="gradient-text">Skills & Ecosystem</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Comprehensive full-stack tech stack spanning modern web frameworks, mobile SDKs, server engines, cloud infrastructure, and developer toolchains.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-mono font-semibold rounded-full transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30 border border-indigo-400/30 scale-105'
                    : 'bg-[#18181B]/80 text-slate-400 hover:text-white border border-white/10 hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.map((category, catIdx) => {
            const IconComponent = getCategoryIcon(category.title);

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                className="p-6 rounded-2xl bg-[#18181B] border border-white/10 hover:border-indigo-500/40 transition-all glass-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                    <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{category.title}</h3>
                      <p className="text-[11px] font-mono text-slate-400">
                        {category.skills.length} Technical Metrics
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                            {skill.name}
                            {skill.popular && (
                              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                                <Sparkles className="w-2.5 h-2.5" />
                                Core
                              </span>
                            )}
                          </span>
                          <span className="font-mono text-slate-400">{skill.level}%</span>
                        </div>

                        <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden p-[1px]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: 'easeOut' }}
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 shadow-[0_0_8px_rgba(99,102,241,0.6)]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Verified Competency</span>
                  <span className="text-cyan-400">Enterprise Ready</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
