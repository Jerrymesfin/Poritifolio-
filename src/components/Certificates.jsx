
import { motion } from 'motion/react';
import {
  Award,
  ExternalLink,
  FileCheck,
  Palette,
  Code2,
} from 'lucide-react';
import SectionHeading from './SectionHeading';

const certificates = [
  {
    id: 'finwise',
    title: 'FinWise Acceleration Bootcamp',
    organization: 'Entrepreneurship Development Institute (EDI)',
    description:
      'Participated in a 12-day FinWise Acceleration Bootcamp held in Addis Ababa, Ethiopia, focused on fintech ecosystems, design thinking, startup validation, digital payments, cybersecurity, and investment readiness.',
    image: '/assets/finwise_acceleration_certificate.jpg',
    type: 'Professional Development',
    icon: Award,
  },
  {
    id: 'codealpha',
    title: 'Full Stack Development Internship',
    organization: 'CodeAlpha',
    description:
      'Received an official offer to participate in the CodeAlpha Full Stack Development Internship, gaining practical experience through hands-on software development tasks and projects.',
    image: '/assets/codealpha_internship_offer_letter.jpg',
    type: 'Internship',
    icon: FileCheck,
  },
  {
    id: 'udacity',
    title: 'Programming Fundamentals Nanodegree',
    organization: 'Udacity',
    description:
      'Successfully completed the Programming Fundamentals Nanodegree program on Udacity. Gained solid knowledge in coding fundamentals, problem-solving, and software development basics, preparing for more advanced projects and continuous skill growth.',
    image: '/assets/udacity_certificate.jpg',
    type: 'Technical Learning',
    icon: Code2,
  },
  {
    id: 'horizon',
    title: 'Graphics Design Course',
    organization: 'Horizon Educational Center',
    description:
      'Successfully completed the Graphics Design Course with 100% completion. Developed skills in logo creation, branding, typography, layout design, and digital illustration. Built a professional design portfolio focused on both print and digital media through dedicated practice over two months.',
    image: '/assets/horizon_graphics_certificate.jpg',
    type: 'Creative Skills',
    icon: Palette,
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Learning & Professional Background"
          title="Certificates & Achievements"
          subtitle="A collection of professional development programs, technical learning achievements, and creative design training."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((item, idx) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-panel rounded-2xl overflow-hidden hover:border-cyan-400/40 transition-colors"
              >
                <a
                  href={item.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${item.title}`}
                  className="block bg-slate-950/60 p-4 sm:p-6"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-64 object-contain rounded-lg"
                  />
                </a>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-cyan-300 text-xs font-mono uppercase tracking-wider">
                    <Icon className="w-4 h-4" />
                    {item.type}
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-cyan-300">
                    {item.organization}
                  </p>

                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  <a
                    href={item.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
                  >
                    View document
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
