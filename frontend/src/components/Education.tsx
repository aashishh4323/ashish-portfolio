import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION_ITEMS } from "../data/portfolioData";

export function Education() {
  return (
    <section
      id="education"
      className="mx-auto w-full max-w-[1920px] bg-white px-6 py-16 sm:px-12 lg:px-[133px] lg:py-[80px]"
    >
      <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#e5e5e5] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-plex-mono text-sm uppercase tracking-widest text-[#616161]">
            Academic Background
          </p>
          <h2 className="font-inter mt-2 text-[42px] font-medium leading-[1.08] tracking-[-0.03em] text-black sm:text-[64px]">
            Education
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {EDUCATION_ITEMS.map((edu, idx) => (
          <motion.article
            key={edu.degree}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="flex flex-col justify-between rounded-[28px] border border-[#e5e5e5] bg-[#fafafa] p-8 transition-colors hover:border-[#bdbdbd] hover:bg-white"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-plex-mono rounded-full border border-[#d4d4d4] bg-white px-3 py-1 text-xs text-black">
                  {edu.period}
                </span>
                <GraduationCap className="h-5 w-5 text-[#616161]" />
              </div>
              <h3 className="font-inter mt-5 text-xl font-medium leading-snug text-black">
                {edu.degree}
              </h3>
              <p className="font-dm-sans mt-2 text-base text-[#444]">{edu.institution}</p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[#e5e5e5] pt-4 text-sm text-[#616161]">
              <span className="font-dm-sans">{edu.location}</span>
              <span className="font-plex-mono text-xs">{edu.boardOrStatus}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
