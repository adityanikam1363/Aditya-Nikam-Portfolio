import { motion } from 'framer-motion';
import { Code2, Cpu, Wrench } from 'lucide-react';
import { skillGroups } from '../data/portfolioData';

const groupIcons = [Code2, Cpu, Wrench];

export default function Skills() {
  return (
    <section id="skills" className="container-editorial py-16 sm:py-24 lg:py-28">
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45 }}
        className="section-display-heading"
      >
        skills.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="mt-6 max-w-[700px] text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.72] text-navy"
      >
        Technologies and tools I use to build responsive interfaces, integrate
        REST APIs, and ship full-stack and AI-assisted projects.
      </motion.p>

      <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
        {skillGroups.map((group, idx) => {
          const Icon = groupIcons[idx] || Code2;
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="border-t border-olive/30 pt-6"
            >
              <div className="flex items-center gap-2.5 text-navy">
                <Icon className="h-[18px] w-[18px] text-olive" strokeWidth={1.9} />
                <h3 className="text-[18px] sm:text-[19px] font-semibold tracking-[-0.01em]">
                  {group.category}
                </h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-[6px] border border-olive/40 bg-transparent px-3.5 py-1.5 text-[14px] sm:text-[15px] font-normal text-navy transition-colors duration-200 hover:bg-lemon-strong hover:border-olive"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
