
import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Eye,
  Github,
  Sparkles,
  Code2,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import ProjectModal from './ProjectModal';
import { PROJECTS } from '../data/portfolioData';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const flagship = PROJECTS.find((p) => p.featured);
  const secondaryProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="My Work"
          title="Projects I've Built"
          subtitle="A selection of software projects demonstrating my experience with frontend development, backend systems, databases, and practical problem-solving."
        />

        {/* Flagship Project */}
        {flagship && (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative mb-10 rounded-3xl p-[1px] bg-gradient-to-br from-cyan-400/70 via-blue-500/40 to-sky-400/50 shadow-[0_24px_60px_-15px_rgba(2,6,23,0.9),0_0_40px_-12px_rgba(34,211,238,0.25)]"
          >
            <div className="rounded-[calc(1.5rem-1px)] bg-[#060E20]/95 backdrop-blur-xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-9 lg:p-10 items-center">

                <div className="lg:col-span-8 space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-400/15 text-cyan-200 border border-cyan-400/40">
                      <Sparkles className="w-3.5 h-3.5" />
                      {flagship.badge || 'Featured Project'}
                    </span>

                    <span className="px-3 py-1.5 rounded-full text-xs font-mono bg-white/5 text-slate-300 border border-white/10">
                      {flagship.category}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-300 mb-2">
                      Flagship Project
                    </p>

                    <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                      {flagship.name}
                    </h3>
                  </div>

                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                    {flagship.summary}
                  </p>

                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                      Technologies Used
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {flagship.technologies?.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-lg text-xs font-mono bg-cyan-500/10 text-cyan-200 border border-cyan-400/25"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <div className="rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/5 border border-cyan-400/20 p-6">
                    <div className="w-12 h-12 rounded-xl bg-cyan-400/15 border border-cyan-400/25 flex items-center justify-center mb-5">
                      <Code2 className="w-6 h-6 text-cyan-300" />
                    </div>

                    <h4 className="text-lg font-bold text-white mb-2">
                      Project Overview
                    </h4>

                    <p className="text-sm text-slate-400 leading-relaxed mb-6">
                      Explore the project's purpose, key features, and technical implementation.
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(flagship)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                    >
                      <Eye className="w-4 h-4" />
                      Explore Project
                    </button>

                    {flagship.githubUrl && (
                      <a
                        href={flagship.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium bg-white/5 hover:bg-cyan-400/10 text-slate-200 border border-cyan-400/25 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        View GitHub Repository
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* Other Projects */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-300">
              More Projects
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Other Development Work
            </h3>
          </div>

          <span className="text-xs text-slate-400 font-mono">
            {secondaryProjects.length} Projects
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="glass-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between border border-white/10 hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center">
                    <Code2 className="w-5 h-5 text-cyan-300" />
                  </div>

                  {project.category && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-white/5 text-slate-300 border border-white/10">
                      {project.category}
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                  {project.name}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-300/90 leading-relaxed">
                  {project.summary}
                </p>

                {project.technologies?.length > 0 && (
                  <div className="mt-5">
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                      Technologies
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.04] text-slate-300 border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border border-cyan-400/35 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Eye className="w-4 h-4" />
                  Project Details
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
