import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../data/portfolioData';
import ProjectVisual from './ProjectVisual';

export default function Projects() {
  return (
    <section id="work" className="container-editorial py-16 sm:py-24 lg:py-28">
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45 }}
        className="section-display-heading"
      >
        work.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="mt-6 max-w-[740px] text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.72] text-navy"
      >
        Selected projects spanning AI-powered web assistants, automated
        WhatsApp and IVR workflows, agentic e-commerce, and open-source
        recommendation tooling.
      </motion.p>

      {/* Borderless 2-Column Case Study Grid (Exact Figma Layout) */}
      <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16 gap-y-16 lg:gap-y-20">
        {projects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: (idx % 2) * 0.1 }}
            className="group flex flex-col"
          >
            {/* Sharp-Cornered Media Frame (0px border-radius matching Figma) */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-none">
              <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <ProjectVisual projectId={project.id} title={project.title} />
                )}
              </div>
            </div>

            {/* Italic Meta Line (matching Figma italic date placement) */}
            <p className="mt-5 text-[13px] sm:text-[14px] italic text-navy/85">
              {project.meta}
            </p>

            {/* Bold Project Title */}
            <h3 className="mt-1.5 text-[22px] sm:text-[24px] font-semibold tracking-[-0.015em] text-navy">
              {project.title}
            </h3>

            <p className="text-[14px] font-medium text-olive">
              {project.subtitle}
            </p>

            {/* Description */}
            <p className="mt-2.5 text-[15px] sm:text-[16px] leading-[1.68] text-navy/90 max-w-[540px]">
              {project.description}
            </p>

            {/* Minimal Inline Links */}
            <div className="mt-4 flex flex-wrap items-center gap-6 text-[15px] font-medium text-navy">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-olive/50 underline-offset-4 transition-colors hover:decoration-navy"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline decoration-olive/50 underline-offset-4 transition-colors hover:decoration-navy"
                >
                  <Github className="h-4 w-4" strokeWidth={1.9} />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
