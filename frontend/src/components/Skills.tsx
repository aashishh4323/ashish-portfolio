import { motion } from "framer-motion";
import { SKILL_GROUPS, type SkillGroup } from "../data/portfolioData";

function SkillCard({ group }: { group: SkillGroup }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className="flex flex-col justify-between rounded-[32px] border border-[#e5e5e5] bg-[#fafafa] p-8 transition-colors hover:border-[#bdbdbd] hover:bg-white sm:p-10"
    >
      {group.kind === "icons" ? (
        <div className="mb-8 flex flex-wrap gap-3.5">
          {group.items.map((item) => (
            <div
              key={item.name}
              className="flex h-[82px] min-w-[82px] flex-col items-center justify-center rounded-[22px] border border-[#e5e5e5] bg-white px-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              <span className="font-plex-mono text-base font-medium text-black">
                {item.badge}
              </span>
              <span className="font-inter mt-1 text-[11px] font-medium text-[#616161]">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="mb-8 flex flex-wrap gap-3">
          {group.items.map((item) => (
            <span
              key={item.name}
              className="font-dm-sans inline-flex min-h-[46px] items-center rounded-full border border-[#d9d9d9] bg-white px-5 py-2 text-[16px] font-normal text-black"
            >
              {item.name}
            </span>
          ))}
        </div>
      )}

      <div>
        <h3 className="font-inter text-[26px] font-medium leading-[1.2] text-black sm:text-[32px]">
          {group.title}
        </h3>
        <p className="font-dm-sans mt-3 text-[17px] font-light leading-[1.45] text-[#616161] sm:text-[19px]">
          {group.description}
        </p>
      </div>
    </motion.article>
  );
}

export function Skills() {
  const col1 = SKILL_GROUPS.filter((g) => g.column === 1);
  const col2 = SKILL_GROUPS.filter((g) => g.column === 2);
  const col3 = SKILL_GROUPS.filter((g) => g.column === 3);

  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-[1920px] bg-white px-6 py-20 sm:px-12 lg:px-[133px] lg:py-[110px]"
    >
      <div className="mx-auto mb-16 max-w-[1212px] text-center lg:mb-20">
        <p className="font-plex-mono mb-4 text-sm uppercase tracking-widest text-[#616161]">
          Technical Capabilities
        </p>
        <h2 className="font-inter text-[48px] font-medium leading-[1.03] tracking-[-0.03em] text-black sm:text-[72px] lg:text-[96px]">
          Skills that fuel my passion
        </h2>
      </div>

      {/* Figma 3-column bento architecture (586 / 442 / 586 ratio) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-4">
          {col1.map((group) => (
            <SkillCard key={group.id} group={group} />
          ))}
        </div>
        <div className="flex flex-col gap-5 lg:col-span-4">
          {col2.map((group) => (
            <SkillCard key={group.id} group={group} />
          ))}
        </div>
        <div className="flex flex-col gap-5 lg:col-span-4">
          {col3.map((group) => (
            <SkillCard key={group.id} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
