import React from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  Smartphone,
  Cpu,
  Server,
  Zap,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { SERVICES_DATA } from '../../data/portfolioData';

export const Services: React.FC = () => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe':
        return Globe;
      case 'Smartphone':
        return Smartphone;
      case 'Cpu':
        return Cpu;
      case 'Server':
        return Server;
      case 'Zap':
        return Zap;
      case 'RefreshCw':
        return RefreshCw;
      default:
        return Cpu;
    }
  };

  return (
    <section id="services" className="py-24 relative z-10 overflow-hidden bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-mono font-semibold tracking-wide uppercase">
            <Cpu className="w-3.5 h-3.5" />
            <span>Core Offerings</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Services & <span className="gradient-text">Engineering Solutions</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            End-to-end technical capabilities designed to take applications from concept to high-scale production deployment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, idx) => {
            const Icon = getServiceIcon(service.icon);

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group p-8 rounded-3xl bg-[#18181B] border border-white/10 hover:border-indigo-500/50 transition-all flex flex-col justify-between glass-card relative overflow-hidden"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none blur-xl`}
                />

                <div className="relative z-10">
                  <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 w-fit mb-6 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-md">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-white/10">
                    <div className="text-[11px] font-mono uppercase text-indigo-400 font-semibold tracking-wider mb-2">
                      Key Deliverables:
                    </div>
                    {service.deliverables.map((deliv, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                  <a
                    href="#contact"
                    className="text-xs font-mono font-bold text-indigo-400 group-hover:text-cyan-300 flex items-center gap-1 transition-colors"
                  >
                    <span>Discuss Requirement</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
