
import { useEffect, useState } from 'react';
import { Download, Mail, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    let animationFrame;

    const updateActiveSection = () => {
      const activationPoint = 150;
      let currentSection = sections[0];

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= activationPoint) {
          currentSection = section;
        } else {
          break;
        }
      }

      setActiveSection(`#${currentSection.id}`);
    };

    const handleScroll = () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }

      animationFrame = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);

      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  const handleNavClick = (href) => {
    setActiveSection(href);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#030712]/85 backdrop-blur-xl border-b border-cyan-400/15 shadow-lg shadow-black/40'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-18 flex items-center justify-between"
      >
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
        >
          <span className="h-9 w-9 rounded-xl bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-sky-400/20 border border-cyan-400/40 flex items-center justify-center text-sm font-bold text-cyan-200 group-hover:border-cyan-300/70 transition-colors shadow-[0_0_16px_rgba(34,211,238,0.18)]">
            EM
          </span>
          <span className="font-display font-semibold text-sm sm:text-base text-slate-100 tracking-tight">
            {PROFILE.name}
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;

            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isActive
                      ? 'text-cyan-300 bg-cyan-400/10 border border-cyan-400/25'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:flex items-center">
          {PROFILE.cvPath ? (
            <a
              href={PROFILE.cvPath}
              download
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-cyan-500/20 to-blue-600/25 text-cyan-200 border border-cyan-400/40 hover:border-cyan-300/70 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Download className="w-4 h-4 text-cyan-300" />
              Download CV
            </a>
          ) : (
            <a
           href={`https://mail.google.com/mail/?view=cm&to=${PROFILE.email}`}
          target="_blank"
          rel="noopener noreferrer"


              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-cyan-500/15 to-blue-600/20 text-cyan-200 border border-cyan-400/35 hover:border-cyan-300/65 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Mail className="w-4 h-4 text-cyan-300" />
              Get in Touch
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 border border-cyan-400/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden bg-[#050C1C]/95 backdrop-blur-xl border-b border-cyan-400/20"
          >
            <div className="px-5 py-4 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-400/30'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <div className="pt-2">
                {PROFILE.cvPath ? (
                  <a
                    href={PROFILE.cvPath}
                    download
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm font-medium bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download CV
                  </a>
                ) : (
                  <a
                    href={`mailto:${PROFILE.email}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm font-medium bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 hover:from-cyan-300 hover:to-blue-400 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Get in Touch
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
