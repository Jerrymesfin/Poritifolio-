import { motion } from 'motion/react';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          subtitle="Building a rigorous software engineering foundation at Bahir Dar Institute of Technology."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="glass-panel rounded-2xl p-6 sm:p-8 border-l-4 border-l-cyan-400/80"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6 text-cyan-300" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1 text-base font-medium text-cyan-300">
                  {EDUCATION.institution}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    {EDUCATION.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                    <Calendar className="w-3.5 h-3.5 text-cyan-300" />
                    {EDUCATION.period}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-6 pt-5 border-t border-white/10 text-sm sm:text-base text-slate-300/90 leading-relaxed">
            {EDUCATION.note}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
