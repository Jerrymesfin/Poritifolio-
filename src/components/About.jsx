import { motion } from 'motion/react';
import {
  Blocks,
  Bot,
  BrainCircuit,
  Code2,
  Compass,
  Database,
  Globe,
  Layers,
  MessageSquareCode,
  PlugZap,
  SearchCheck,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { INTEREST_CATEGORIES, PROFILE } from '../data/portfolioData';

const categoryIcons = {
  'modern-web': Globe,
  'ai-emerging': BrainCircuit,
  'other-tech': Compass,
};

const itemIcons = {
  'Full-Stack Development': Layers,
  'Modern Frontend Technologies': Code2,
  'Backend Development': Server,
  'API Integration': PlugZap,
  'Generative AI': Sparkles,
  'Large Language Models (LLMs)': BrainCircuit,
  'Retrieval-Augmented Generation (RAG)': SearchCheck,
  'AI Agents and Agentic AI': Bot,
  'AI-powered Applications': Workflow,
  'Prompt Engineering': MessageSquareCode,
  'Web Security': ShieldCheck,
  'Mobile Application Development': Smartphone,
  'Software Architecture': Blocks,
  'Database Systems': Database,
};

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Building practical solutions through engineering & curiosity"
          subtitle="Combining software engineering fundamentals with modern web technologies and an active interest in emerging AI systems."
        />

        {/* Bio & Academic Context */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="glass-panel rounded-2xl p-6 sm:p-8 mb-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-slate-300 text-base sm:text-[17px] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 text-sm">
              <div className="rounded-xl bg-white/[0.03] border border-cyan-400/15 p-4">
                <p className="text-xs font-mono uppercase tracking-wider text-cyan-300/90">
                  Institution
                </p>
                <p className="mt-1 font-medium text-slate-100">
                  {PROFILE.institution}
                </p>
              </div>
              <div className="rounded-xl bg-white/[0.03] border border-cyan-400/15 p-4">
                <p className="text-xs font-mono uppercase tracking-wider text-cyan-300/90">
                  Location
                </p>
                <p className="mt-1 font-medium text-slate-100">
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Areas of Interest Subsection */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-3"
          >
            <div>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Areas of Interest
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-slate-400 max-w-2xl">
                Topics I am actively exploring and learning about to guide my growth as an aspiring full-stack developer.
              </p>
            </div>
            <span className="inline-flex self-start sm:self-auto items-center px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-400/25">
              Learning &amp; Exploration
            </span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {INTEREST_CATEGORIES.map((category, catIdx) => {
              const CategoryIcon = categoryIcons[category.id] || Compass;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: catIdx * 0.08 }}
                  className="glass-panel rounded-2xl p-6 flex flex-col hover:border-cyan-400/40 transition-colors"
                >
                  <div className="flex items-start gap-3.5 pb-4 border-b border-white/10">
                    <span className="h-10 w-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center shrink-0">
                      <CategoryIcon className="w-5 h-5 text-cyan-300" />
                    </span>
                    <div>
                      <h4 className="text-lg font-semibold text-white leading-snug">
                        {category.title}
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5 flex-1">
                    {category.items.map((item) => {
                      const ItemIcon = itemIcons[item.name] || Code2;
                      return (
                        <li
                          key={item.name}
                          className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.025] border border-white/[0.07] hover:border-cyan-400/30 hover:bg-cyan-500/[0.04] transition-colors"
                        >
                          <span className="mt-0.5 h-7 w-7 rounded-lg bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center shrink-0">
                            <ItemIcon className="w-3.5 h-3.5 text-cyan-300" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-100 leading-snug">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-400 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
