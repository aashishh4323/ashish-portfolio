import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { CERTIFICATIONS_ITEMS } from "../data/portfolioData";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="mx-auto w-full max-w-[1920px] bg-white px-6 py-16 sm:px-12 lg:px-[133px] lg:py-[70px]"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#e5e5e5] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-plex-mono text-sm uppercase tracking-widest text-[#616161]">
            Verified Credentials
          </p>
          <h2 className="font-inter mt-2 text-[42px] font-medium leading-[1.08] tracking-[-0.03em] text-black sm:text-[64px]">
            Certifications
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CERTIFICATIONS_ITEMS.map((cert, idx) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="flex flex-col justify-between rounded-[24px] border border-[#e5e5e5] bg-[#fafafa] p-6 transition hover:border-[#bdbdbd] hover:bg-white"
          >
            <div className="flex items-center justify-between">
              <span className="font-plex-mono text-xs text-[#616161]">{cert.category}</span>
              <BadgeCheck className="h-5 w-5 text-[#3B4FF5]" />
            </div>
            <div className="mt-6">
              <h3 className="font-inter text-lg font-medium leading-snug text-black">
                {cert.title}
              </h3>
              <p className="font-dm-sans mt-1.5 text-sm text-[#616161]">{cert.issuer}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
