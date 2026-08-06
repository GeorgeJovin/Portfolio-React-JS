import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  ArrowDown,
  Sparkles,
  Terminal,
  Code,
  Layers,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaReact } from 'react-icons/fa6';
import { PERSONAL_INFO, HERO_TYPING_TITLES } from '../../constants';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = HERO_TYPING_TITLES[titleIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && currentText === fullText) {
      typingSpeed = 2200;
      const timeout = setTimeout(() => setIsDeleting(true), typingSpeed);
      return () => clearTimeout(timeout);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % HERO_TYPING_TITLES.length);
      return;
    }

    const timeout = setTimeout(() => {
      setCurrentText(
        isDeleting
          ? fullText.substring(0, currentText.length - 1)
          : fullText.substring(0, currentText.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, titleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#09090B]"
    >
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col gap-6 text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#18181B] border border-indigo-500/30 w-fit shadow-lg shadow-indigo-500/5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono text-slate-300">
              {PERSONAL_INFO.status}
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
              Hello, I'm <br />
              <span className="gradient-text">{PERSONAL_INFO.name}</span>
            </h1>

            <div className="h-10 sm:h-12 flex items-center font-mono text-xl sm:text-2xl lg:text-3xl text-indigo-400 font-semibold">
              <Terminal className="w-6 h-6 mr-3 text-cyan-400 inline shrink-0" />
              <span>{currentText}</span>
              <span className="inline-block w-2.5 h-6 ml-1 bg-cyan-400 animate-pulse" />
            </div>
          </div>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
            <span className="font-semibold text-white">
              Build Scalable Web & Mobile Experiences.
            </span>{' '}
            Full Stack Developer specializing in high-performance frontend architectures with{' '}
            <span className="text-indigo-400 font-medium">React.js</span>,{' '}
            <span className="text-purple-400 font-medium">Next.js</span>, and{' '}
            <span className="text-cyan-400 font-medium">React Native</span>, backed by scalable{' '}
            <span className="text-indigo-300 font-medium">Node.js</span> REST APIs.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 pt-1">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>2+ Years Engineering Exp</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <Layers className="w-3.5 h-3.5 text-purple-400" />
              <span>Web, iOS & Android</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={onOpenResumeModal}
              className="px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 shadow-[0_0_25px_rgba(99,102,241,0.4)] hover:shadow-[0_0_35px_rgba(99,102,241,0.6)] hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>View & Download Resume</span>
            </button>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-[#18181B] hover:bg-[#27272A] border border-white/10 hover:border-white/20 transition-all flex items-center gap-2 group cursor-pointer"
            >
              <FaGithub className="w-4 h-4 text-indigo-400 group-hover:text-white transition-colors" />
              <span>GitHub</span>
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-[#18181B] hover:bg-[#27272A] border border-white/10 hover:border-white/20 transition-all flex items-center gap-2 group cursor-pointer"
            >
              <FaLinkedin className="w-4 h-4 text-cyan-400 group-hover:text-white transition-colors" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 opacity-30 blur-xl animate-pulse-glow" />

            <div className="relative rounded-2xl bg-[#18181B] border border-white/10 shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-[#09090B] border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <Code className="w-3.5 h-3.5 text-indigo-400" />
                  <span>EngineerProfile.ts</span>
                </div>
                <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>v2.4.0</span>
                </div>
              </div>

              <div className="p-6 font-mono text-xs sm:text-sm text-slate-300 leading-relaxed overflow-x-auto space-y-2">
                <p>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-indigo-300">engineer</span>{' '}
                  <span className="text-purple-400">=</span> &#123;
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">name:</span>{' '}
                  <span className="text-emerald-300">'{PERSONAL_INFO.name}'</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">role:</span>{' '}
                  <span className="text-emerald-300">'Senior Full Stack Engineer'</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">coreStack:</span> [
                </p>
                <p className="pl-8 text-cyan-300">
                  'React.js', 'Next.js', 'React Native', 'TypeScript', 'Node.js'
                </p>
                <p className="pl-4">],</p>
                <p className="pl-4">
                  <span className="text-slate-400">architecture:</span>{' '}
                  <span className="text-amber-300">'Clean & Modular'</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">mobileTarget:</span> [
                  <span className="text-cyan-300">'iOS'</span>,{' '}
                  <span className="text-cyan-300">'Android'</span>,{' '}
                  <span className="text-cyan-300">'Huawei'</span>],
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">passion:</span>{' '}
                  <span className="text-emerald-300">
                    'Building sub-100ms ultra-fluid UX'
                  </span>
                </p>
                <p>&#125;;</p>

                <div className="pt-3 border-t border-white/10 mt-3 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="text-indigo-400 font-semibold">
                    Full Stack Architect
                  </span>
                  <span className="text-emerald-400 font-mono flex items-center gap-1">
                    <FaReact className="w-3.5 h-3.5 text-cyan-400" />
                    Verified
                  </span>
                </div>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-6 px-4 py-3 rounded-2xl bg-[#18181B] border border-indigo-500/40 shadow-xl hidden sm:flex items-center gap-3"
            >
              <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400">
                <FaReact className="w-5 h-5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Full Stack Mastery</div>
                <div className="text-[10px] text-slate-400">React 19, Next & Node APIs</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -top-6 -right-6 px-4 py-3 rounded-2xl bg-[#18181B] border border-cyan-500/40 shadow-xl hidden sm:flex items-center gap-3"
            >
              <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">GenAI Chatbot Tech</div>
                <div className="text-[10px] text-slate-400">Real-time Stream Viz</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none opacity-70 hover:opacity-100 transition-opacity">
        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="p-2 rounded-full bg-white/5 border border-white/10 text-indigo-400"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </div>
    </section>
  );
};
