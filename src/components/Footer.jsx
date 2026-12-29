import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="container-editorial border-t border-olive/15 py-10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-5 text-[14px] text-navy/80">
        <p>
          &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 text-navy">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:opacity-65 transition-opacity"
            >
              <Github className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:opacity-65 transition-opacity"
            >
              <Linkedin className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </a>
            <a
              href={personalInfo.social.email}
              aria-label="Email"
              className="hover:opacity-65 transition-opacity"
            >
              <Mail className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-olive hover:text-navy transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
