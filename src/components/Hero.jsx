import { motion } from 'framer-motion';
import { Download, ExternalLink } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

function Sparkle({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z"
        stroke="#474306"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="#474306"
      />
    </svg>
  );
}

function DiagonalSlashes() {
  return (
    <svg
      viewBox="0 0 110 42"
      fill="none"
      aria-hidden="true"
      className="h-7 sm:h-9 w-auto"
    >
      {[10, 29, 48, 67, 86].map((x) => (
        <line
          key={x}
          x1={x}
          y1="36"
          x2={x + 14}
          y2="6"
          stroke="#474306"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="container-editorial pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-32"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-14 lg:gap-8">
        {/* Left Editorial Text Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-7 order-2 lg:order-1 text-left"
        >
          <p className="text-[22px] sm:text-[26px] lg:text-[28px] font-medium text-navy leading-snug mb-2">
            Hello, I&rsquo;m {personalInfo.name.split(' ')[0]},
          </p>

          <h1
            className="font-extrabold text-navy tracking-[-0.03em] leading-[1.01]"
            style={{ fontSize: 'clamp(3.35rem, 8.2vw, 6.25rem)' }}
          >
            <span className="block">{personalInfo.headlineLine1}</span>
            <span className="block">{personalInfo.headlineLine2}</span>
          </h1>

          <p className="mt-3 text-[20px] sm:text-[25px] lg:text-[28px] font-medium text-navy leading-snug">
            based in {personalInfo.locationShort}.
          </p>

          {/* Offset Resume Button (Exact Figma Pattern) */}
          <div className="mt-9 sm:mt-11 flex flex-wrap items-center gap-6">
            <div className="offset-btn-wrap">
              <span className="offset-btn-back" aria-hidden="true" />
              <a
                href={personalInfo.resumeDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="offset-btn-face"
              >
                <Download className="h-[17px] w-[17px]" strokeWidth={1.9} />
                <span>Download Resume</span>
              </a>
            </div>

            <a
              href={personalInfo.resumeViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[15px] font-normal text-navy/80 underline-offset-4 hover:text-navy hover:underline transition-colors"
            >
              <span>View online</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Right Circular Frame + Figma Geometric Doodles */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <div className="relative w-[270px] sm:w-[350px] lg:w-[390px] xl:w-[420px] aspect-square">
            {/* Offset Thin Olive Outline Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 -left-3 h-full w-full rounded-full border border-olive"
              style={{ transform: 'translate(10px, 14px)' }}
            />

            {/* Main Circular Portrait / Monogram Frame */}
            <div className="relative z-10 h-full w-full overflow-hidden rounded-full bg-[#ECE8BA] border border-olive/15">
              {personalInfo.avatarUrl ? (
                <img
                  src={personalInfo.avatarUrl}
                  alt={personalInfo.name}
                  className="h-full w-full object-cover object-[50%_22%]"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#E7E3B8] select-none">
                  {/* Subtle editorial architectural arcs inside avatar placeholder */}
                  <svg
                    viewBox="0 0 400 400"
                    className="absolute inset-0 h-full w-full opacity-25"
                    aria-hidden="true"
                  >
                    <circle cx="200" cy="200" r="165" fill="none" stroke="#474306" strokeWidth="1" />
                    <circle cx="200" cy="200" r="120" fill="none" stroke="#03045E" strokeWidth="1" strokeDasharray="4 6" />
                    <line x1="60" y1="310" x2="340" y2="90" stroke="#474306" strokeWidth="0.8" />
                  </svg>
                  <div className="relative z-10 flex flex-col items-center text-center px-6">
                    <span className="text-[76px] sm:text-[98px] lg:text-[112px] font-extrabold leading-none tracking-[-0.06em] text-navy">
                      AN
                    </span>
                    <span className="mt-2 h-[1px] w-14 bg-olive/60" />
                    <span className="mt-3 text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.2em] text-olive">
                      Frontend Dev
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Top-Right Cluster of 3 Four-Point Sparkles */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-2 right-1 sm:right-2 z-20"
            >
              <Sparkle className="h-8 w-8 sm:h-10 sm:w-10" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 3.6, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-7 -right-3 sm:-right-4 z-20"
            >
              <Sparkle className="h-5 w-5 sm:h-6 sm:w-6" />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 3.2, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -top-5 right-10 sm:right-12 z-20"
            >
              <Sparkle className="h-4 w-4 sm:h-5 sm:w-5" />
            </motion.div>

            {/* Bottom-Left Cluster of 5 Diagonal Slash Strokes */}
            <div className="pointer-events-none absolute bottom-5 -left-5 sm:bottom-8 sm:-left-6 z-20">
              <DiagonalSlashes />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
