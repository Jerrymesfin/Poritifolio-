import { motion } from 'motion/react';
import { Code, Compass, Cpu } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SKILL_GROUPS } from '../data/portfolioData';

const groupIcons = {
  'web-frontend': Code,
  'fullstack-engineering': Compass,
  'learning-interests': Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills & Focus"
          title="Technologies & engineering interests"
          subtitle="Core web technologies I build with alongside the technical domains I am actively developing."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = groupIcons[group.id] || Code;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="glass-panel rounded-2xl p-6 flex flex-col hover:border-cyan-400/40 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-cyan-300" />
                </div>

                <h3 className="text-lg font-semibold text-white">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium bg-white/[0.04] text-slate-200 border border-white/10"
                    >
                      {item}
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
}
