import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, CheckCircle2, Award, Briefcase, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO } from '../../constants';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/90"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[#18181B] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#09090B]/60">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{PERSONAL_INFO.name} — Resume Overview</h3>
                <p className="text-xs text-slate-400">{PERSONAL_INFO.title}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Job Opportunity — Resume Download Request`}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors shadow-lg shadow-indigo-600/30"
              >
                <Download className="w-3.5 h-3.5" />
                Contact for PDF
              </a>
              <button
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-6 overflow-y-auto space-y-6 text-slate-300 text-sm">
            <div className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/20">
              <h4 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Award className="w-4 h-4 text-indigo-400" /> Executive Profile
              </h4>
              <p className="text-slate-300 leading-relaxed">
                Full Stack Developer with 2+ years of experience designing, developing, and maintaining scalable web and mobile applications. Proficient in building responsive frontend applications using React.js, React Native, and Next.js, while developing secure and scalable backend services using Node.js and RESTful APIs. Experienced in JavaScript, TypeScript, state management with Redux Saga, database integration, authentication, and end-to-end application development.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-purple-400" /> Professional Experience
              </h4>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#09090B]/60 border border-white/5">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold text-white">Frontend Developer</span>
                    <span className="text-xs text-indigo-400 font-mono">05/2024 – Present</span>
                  </div>
                  <div className="text-xs text-slate-400 mb-2">MINDGRAPH TECHNOLOGIES | Coimbatore, India</div>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                      <span>Developed & maintained features for cross-platform job portal application using React Native (Android, iOS, Huawei).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                      <span>Engineered dynamic GenAI chatbot UI with live real-time visual chart responses and stream handlers.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                      <span>Built digital automation signature flow with interactive PDF coordinate selection.</span>
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#09090B]/60 border border-white/5">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold text-white">Frontend Developer Intern</span>
                    <span className="text-xs text-indigo-400 font-mono">09/2023 – 04/2024</span>
                  </div>
                  <div className="text-xs text-slate-400 mb-2">MINDGRAPH TECHNOLOGIES | Coimbatore, India</div>
                </div>

                <div className="p-4 rounded-xl bg-[#09090B]/60 border border-white/5">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold text-white">Frontend Developer Intern</span>
                    <span className="text-xs text-indigo-400 font-mono">05/2023 – 08/2023</span>
                  </div>
                  <div className="text-xs text-slate-400 mb-2">XYLOINC TECHNOLOGIES | Coimbatore, India</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#09090B]/60 border border-white/5">
                <h4 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" /> Education
                </h4>
                <div className="font-bold text-white text-sm">B.Tech in Information Technology</div>
                <div className="text-xs text-slate-400">Coimbatore Institute of Engineering and Technology</div>
                <div className="text-xs text-slate-500 mt-1">2020 – 2024 | Coimbatore, India</div>
              </div>

              <div className="p-4 rounded-xl bg-[#09090B]/60 border border-white/5">
                <h4 className="text-xs font-semibold text-purple-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Award className="w-4 h-4" /> Key Certifications
                </h4>
                <ul className="space-y-1 text-xs text-slate-300">
                  <li>• Microsoft Azure Fundamentals (AZ-900)</li>
                  <li>• Programming in Java (NPTEL)</li>
                  <li>• The Joy of Computing Using Python (NPTEL)</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
