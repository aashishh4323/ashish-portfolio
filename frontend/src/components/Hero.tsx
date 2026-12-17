import { motion } from "framer-motion";
import portraitImg from "../assets/ashish-portrait.jpg";
import heroArrowSvg from "../assets/figma/hero-arrow.svg";
import { PERSONAL_INFO } from "../data/portfolioData";
import { TopBrandBar } from "./Navbar";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[820px] w-full flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_50%_42%,#b5b5b5_0%,#969696_58%,#868686_100%)] lg:min-h-[972px]"
    >
      <TopBrandBar />

      {/* Centered Monochrome Studio Portrait matching Figma Hero */}
      <div className="pointer-events-none absolute inset-0 flex items-end justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="relative h-[80%] w-[92%] max-w-[720px] overflow-hidden sm:h-[84%] sm:w-[70%]"
          style={{
            maskImage:
              "radial-gradient(ellipse 68% 82% at 50% 48%, #000 58%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 68% 82% at 50% 48%, #000 58%, transparent 100%)",
          }}
        >
          <img
            src={portraitImg}
            alt="Ashish Kumar portrait"
            className="h-full w-full object-cover object-[52%_18%] grayscale contrast-[1.12] brightness-[0.98]"
          />
        </motion.div>
      </div>

      {/* Floating Circular Arrow matching Figma node 20:45 */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute right-[8%] top-[36%] z-20 hidden transition-transform duration-300 hover:scale-105 md:block lg:right-[24%]"
      >
        <img
          src={heroArrowSvg}
          alt=""
          width={141}
          height={141}
          className="h-[104px] w-[104px] lg:h-[141px] lg:w-[141px]"
        />
      </a>

      {/* Giant Scrolling Display Marquee matching Figma node 7:74 */}
      <div className="relative z-10 mt-auto pb-28 pt-40 lg:pb-36">
        <div className="overflow-hidden whitespace-nowrap">
          <div className="animate-hero-marquee select-none">
            <span className="font-inter pr-16 text-[84px] font-medium leading-[0.98] tracking-[-0.03em] text-white sm:text-[140px] md:text-[200px] xl:text-[275px]">
              {PERSONAL_INFO.heroHeadline} —
            </span>
            <span
              aria-hidden="true"
              className="font-inter pr-16 text-[84px] font-medium leading-[0.98] tracking-[-0.03em] text-white sm:text-[140px] md:text-[200px] xl:text-[275px]"
            >
              {PERSONAL_INFO.heroHeadline} —
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
