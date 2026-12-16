import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience & Programs"
          title="Internships & acceleration programs"
          subtitle="Practical learning experiences supporting my growth in software engineering and full-stack development."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-cyan-400/40 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="h-11 w-11 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5 text-cyan-300" />
                  </div>
                  {item.period && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-white/5 text-slate-300 border border-white/10">
                      <Calendar className="w-3.5 h-3.5 text-cyan-300" />
                      {item.period}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-sm font-medium text-cyan-300">
                  {item.organization}
                </p>

                {item.location && (
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{item.location}</span>
                  </div>
                )}

                <p className="mt-4 text-sm sm:text-base text-slate-300/90 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
