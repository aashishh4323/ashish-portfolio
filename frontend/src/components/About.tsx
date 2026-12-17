import { motion } from "framer-motion";
import arrowUpLeftSvg from "../assets/figma/arrow-up-left.svg";
import { PERSONAL_INFO } from "../data/portfolioData";

interface AboutProps {
  onOpenResume: () => void;
}

export function About({ onOpenResume }: AboutProps) {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-[1920px] bg-white px-6 pt-20 pb-12 sm:px-12 lg:px-[133px] lg:pt-[100px] lg:pb-[60px]"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center"
      >
        <p className="font-dm-sans max-w-[1015px] text-[26px] font-medium leading-[1.24] tracking-[-0.015em] text-black sm:text-[34px] xl:text-[40px]">
          {PERSONAL_INFO.aboutLead}
        </p>

        <div className="flex w-full max-w-[487px] flex-col items-start gap-7 lg:items-end">
          <p className="font-dm-sans text-[18px] font-light leading-[1.35] text-[#616161] lg:text-right lg:text-[22px]">
            {PERSONAL_INFO.aboutSecondary}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onOpenResume}
              className="font-plex-mono cursor-pointer rounded-full border border-[#aeaeae] px-5 py-2.5 text-sm text-black transition hover:border-black hover:bg-black hover:text-white"
            >
              Resume PDF
            </button>
            <a
              href="#experience"
              className="group inline-flex items-center gap-4 text-black transition-opacity hover:opacity-75"
            >
              <span className="font-dm-sans text-[24px] font-normal sm:text-[30px]">
                More about me
              </span>
              <img
                src={arrowUpLeftSvg}
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
