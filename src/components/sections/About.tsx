import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Code2,
  Cpu,
  Zap,
  Lightbulb,
  BookOpen,
  Terminal,
  ShieldCheck,
} from 'lucide-react';
import { STATS_DATA } from '../../data/portfolioData';

const AnimatedCounter: React.FC<{ target: number; duration?: number; start: boolean }> = ({
  target,
  duration = 2000,
  start,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [target, duration, start]);

  return <span>{count}</span>;
};

export const About: React.FC = () => {
  const { ref: statsRef, inView: statsInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const mindsets = [
    {
      title: 'Clean Architecture First',
      description:
        'Writing maintainable, loosely coupled code with modular state management and strict TypeScript type boundaries that scale seamlessly as products grow.',
      icon: Code2,
      color: 'from-indigo-500/20 to-purple-500/20 text-indigo-400 border-indigo-500/30',
    },
    {
      title: 'Sub-100ms UX & Performance',
      description:
        'Relentless focus on smooth touch gestures, minimal DOM redraws, zero layout shifts, and bundle-size budgets to ensure lightning response times.',
      icon: Zap,
      color: 'from-cyan-500/20 to-indigo-500/20 text-cyan-400 border-cyan-500/30',
    },
    {
      title: 'Cross-Platform Mastery',
      description:
        'Bridging web and native mobile ecosystems (React Native across iOS, Android, and Huawei AppGallery) with maximum code reuse and native performance.',
      icon: Cpu,
      color: 'from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30',
    },
    {
      title: 'Agile & Enterprise Resilience',
      description:
        'Thriving in high-velocity sprint environments, handling production bugs proactively, and building security-compliant automated workflows.',
      icon: ShieldCheck,
      color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30',
    },
  ];

  return (
    <section id="about" className="py-24 relative z-10 overflow-hidden bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono font-semibold tracking-wide uppercase">
            <Terminal className="w-3.5 h-3.5" />
            <span>Engineering Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Crafting Digital Solutions with <br className="hidden sm:block" />
            <span className="gradient-text">Precision & Engineering Rigor</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Beyond writing lines of code, software engineering is about solving complex human and business problems through elegant, resilient digital architectures.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6 text-slate-300 leading-relaxed text-base"
          >
            <div className="p-6 rounded-2xl bg-[#18181B] border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5 text-indigo-500 pointer-events-none">
                <Lightbulb className="w-48 h-48" />
              </div>

              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-400" />
                Why I Became a Software Engineer
              </h3>
              <p className="mb-4">
                My journey into software engineering started with a deep curiosity for how digital experiences come to life behind the glass. What began as building simple scripts evolved into an unwavering passion for constructing high-capacity web apps, enterprise mobile solutions, and real-time AI tools.
              </p>
              <p className="mb-4">
                During my engineering degree in Information Technology and over 2+ years of professional development at tech firms like <span className="text-indigo-400 font-semibold">Mindgraph Technologies</span>, I've had the privilege of architecting cross-platform apps deployed across Android, iOS, and Huawei devices, as well as building GenAI chatbot visualization modules and automated digital signature engines.
              </p>
              <p className="text-slate-400 text-sm">
                What excites me most today is the intersection of <span className="text-cyan-400 font-medium">modern frontend frameworks</span>, <span className="text-purple-400 font-medium">scalable Node.js backends</span>, and <span className="text-indigo-400 font-medium">AI-driven interactive interfaces</span>.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 grid grid-cols-1 gap-4"
          >
            {mindsets.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#18181B]/60 border border-white/10 hover:border-indigo-500/40 transition-all hover:translate-x-1 glass-card"
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color} border shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl bg-gradient-to-r from-indigo-900/20 via-purple-900/20 to-cyan-900/20 border border-indigo-500/30 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-cyan-500/10 opacity-50 blur-xl" />

          {STATS_DATA.map((stat, idx) => (
            <div key={idx} className="relative z-10 text-center space-y-1">
              <div className="text-3xl sm:text-5xl font-extrabold font-mono text-white tracking-tight flex items-center justify-center">
                {stat.prefix}
                <AnimatedCounter target={stat.value} duration={2000} start={statsInView} />
                <span className="text-indigo-400 ml-0.5">{stat.suffix}</span>
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-200">{stat.label}</div>
              <div className="text-[11px] text-slate-400 max-w-[180px] mx-auto">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
