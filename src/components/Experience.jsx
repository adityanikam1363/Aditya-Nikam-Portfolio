import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { experienceSlides } from '../data/portfolioData';
import ExperienceCard from './ExperienceCard';

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
  }),
};

export default function Experience() {
  const [[activeIndex, direction], setSlide] = useState([0, 0]);
  const total = experienceSlides.length;
  const currentSlide = experienceSlides[activeIndex];

  const goToSlide = (nextIndex) => {
    const wrapped = (nextIndex + total) % total;
    if (wrapped === activeIndex) return;
    setSlide([wrapped, nextIndex > activeIndex ? 1 : -1]);
  };

  const handlePrev = () => {
    setSlide([(activeIndex - 1 + total) % total, -1]);
  };

  const handleNext = () => {
    setSlide([(activeIndex + 1) % total, 1]);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      handleNext();
    }
  };

  return (
    <section
      id="experience"
      className="container-editorial py-16 sm:py-24 lg:py-28"
    >
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45 }}
        className="section-display-heading"
      >
        experience.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="mt-6 max-w-[740px] text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.72] text-navy"
      >
        Startup leadership, collaborative web engineering, and hackathon
        experiences across AI, SaaS, and connected product builds.
      </motion.p>

      {/* Experience Carousel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.12 }}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-roledescription="carousel"
        aria-label="Experience highlights"
        className="mt-10 sm:mt-12 outline-none focus-visible:ring-2 focus-visible:ring-olive/40 rounded-[32px]"
      >
        <div className="overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <ExperienceCard slide={currentSlide} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Minimalist Bottom Navigation: 3 Indicators + Circular Prev/Next Buttons */}
        <div className="mt-7 flex items-center justify-between gap-4 px-1">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Experience slides">
            {experienceSlides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View slide ${slide.number}: ${slide.position}`}
                  onClick={() => goToSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-9 bg-navy'
                      : 'w-2.5 bg-olive/30 hover:bg-olive/55'
                  }`}
                />
              );
            })}
            <span className="ml-2 text-[12px] sm:text-[13px] font-medium text-olive select-none">
              {currentSlide.number} / {String(total).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous experience slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-olive/30 bg-[#FFFDF2] text-navy transition-all duration-200 hover:border-navy hover:bg-lemon-strong active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.9} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next experience slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-olive/30 bg-[#FFFDF2] text-navy transition-all duration-200 hover:border-navy hover:bg-lemon-strong active:scale-95"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
