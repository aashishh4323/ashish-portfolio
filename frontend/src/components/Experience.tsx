import { motion } from "framer-motion";
import { Briefcase, Sparkles } from "lucide-react";
import { EXPERIENCE_ITEMS } from "../data/portfolioData";

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-[1920px] bg-white px-6 py-16 sm:px-12 lg:px-[133px] lg:py-[90px]"
    >
      <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#e5e5e5] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-plex-mono text-sm uppercase tracking-widest text-[#616161]">
            Research &amp; Engineering Experience
          </p>
          <h2 className="font-inter mt-2 text-[42px] font-medium leading-[1.08] tracking-[-0.03em] text-black sm:text-[64px]">
            Experience
          </h2>
        </div>
        <p className="font-dm-sans max-w-[440px] text-base font-light text-[#616161] sm:text-lg">
          Applied machine learning research, benchmark modeling, and explainable feature pipelines.
        </p>
      </div>

      <div className="space-y-8">
        {EXPERIENCE_ITEMS.map((exp) => (
          <motion.article
            key={exp.organization}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-[32px] border border-[#e5e5e5] bg-[#fafafa] p-8 sm:p-12"
          >
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
              <div>
                <span className="font-plex-mono inline-flex items-center gap-2 rounded-full border border-[#d4d4d4] bg-white px-3.5 py-1 text-xs text-black">
                  <Briefcase className="h-3.5 w-3.5 text-[#3B4FF5]" />
                  {exp.period}
                </span>
                <h3 className="font-inter mt-4 text-2xl font-medium text-black sm:text-3xl">
                  {exp.role}
                </h3>
                <p className="font-dm-sans mt-1 text-lg text-[#444]">
                  {exp.organization} — {exp.location}
                </p>
              </div>
              <div className="rounded-2xl border border-[#e5e5e5] bg-white px-5 py-3">
                <span className="font-plex-mono text-xs text-[#616161]">Key Metric</span>
                <p className="font-inter text-xl font-semibold text-black">R² up to 0.999</p>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#3B4FF5]">
              <Sparkles className="h-4 w-4" />
              <span className="font-dm-sans text-base">{exp.projectTitle}</span>
            </div>

            <ul className="mt-5 space-y-3">
              {exp.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="font-dm-sans flex items-start gap-3 text-base leading-relaxed text-[#222]"
                >
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-black" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-2">
              {exp.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-plex-mono rounded-full border border-[#e5e5e5] bg-white px-3.5 py-1 text-xs text-black"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
