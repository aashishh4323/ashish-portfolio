import { motion } from "framer-motion";
import { Award, Users } from "lucide-react";
import { ACHIEVEMENTS_ITEMS } from "../data/portfolioData";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="mx-auto w-full max-w-[1920px] bg-white px-6 py-16 sm:px-12 lg:px-[133px] lg:py-[80px]"
    >
      <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#e5e5e5] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-plex-mono text-sm uppercase tracking-widest text-[#616161]">
            Grants, Presentations &amp; Leadership
          </p>
          <h2 className="font-inter mt-2 text-[42px] font-medium leading-[1.08] tracking-[-0.03em] text-black sm:text-[64px]">
            Achievements
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {ACHIEVEMENTS_ITEMS.map((item, idx) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="flex flex-col justify-between rounded-[28px] border border-[#e5e5e5] bg-[#fafafa] p-8 transition-colors hover:border-black hover:bg-white"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-plex-mono rounded-full bg-black px-3.5 py-1 text-xs text-white">
                  {item.metricBadge}
                </span>
                {idx === 2 ? (
                  <Users className="h-5 w-5 text-[#3B4FF5]" />
                ) : (
                  <Award className="h-5 w-5 text-[#3B4FF5]" />
                )}
              </div>
              <h3 className="font-inter mt-5 text-xl font-medium text-black">{item.title}</h3>
              <p className="font-plex-mono mt-1 text-xs text-[#616161]">
                {item.issuer} · {item.period}
              </p>
              <p className="font-dm-sans mt-4 text-base font-light leading-relaxed text-[#333]">
                {item.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
