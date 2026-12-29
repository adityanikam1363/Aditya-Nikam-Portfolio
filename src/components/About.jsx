import { motion } from 'framer-motion';
import { education, personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="container-editorial py-16 sm:py-24 lg:py-28">
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45 }}
        className="section-display-heading"
      >
        about.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="mt-6 max-w-[740px] text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.72] text-navy"
      >
        {personalInfo.bio}
      </motion.p>

      {/* Indented Education Timeline (Exact Figma Dot + Bold Range Layout) */}
      <div className="mt-14 sm:mt-16 md:pl-[18%] lg:pl-[23%] space-y-11 sm:space-y-14">
        {education.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
          >
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="h-3 w-3 shrink-0 rounded-full bg-navy"
              />
              <h3 className="text-[19px] sm:text-[22px] font-semibold text-navy tracking-[-0.01em]">
                {item.duration}
              </h3>
            </div>

            <div className="mt-2.5 pl-7 max-w-[660px] space-y-1">
              <p className="text-[17px] sm:text-[19px] font-medium text-navy">
                {item.institution}
              </p>
              <p className="text-[15px] sm:text-[17px] leading-[1.65] text-navy/85">
                {item.degree}
              </p>
              <p className="text-[14px] italic text-olive">
                {item.status}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
