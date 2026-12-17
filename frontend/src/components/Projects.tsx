import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, GitFork, Github, ShieldCheck, Star, X } from "lucide-react";
import arrowUpLeftCardSvg from "../assets/figma/arrow-up-left-card.svg";
import {
  FEATURED_PROJECTS,
  PERSONAL_INFO,
  type GitHubRepoItem,
  type ProjectItem,
} from "../data/portfolioData";
import { fetchGitHubRepos } from "../lib/api";

function ProjectVisualCanvas({ project }: { project: ProjectItem }) {
  if (project.theme === "dark-surveillance") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[42px] bg-[#0B0E14] p-8 text-white">
        <div className="flex items-center justify-between">
          <span className="font-plex-mono inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 text-xs text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            YOLOv8 LIVE INFERENCE
          </span>
          <span className="font-plex-mono text-xs text-white/60">RBAC: OPERATOR / ADMIN</span>
        </div>

        <div className="relative my-auto flex items-center justify-center">
          <div className="relative h-44 w-full max-w-[420px] rounded-2xl border border-white/15 bg-white/[0.03] p-5">
            <div className="flex items-center justify-between text-xs text-white/60">
              <span className="font-plex-mono">DRONE-CAM-04 // SECTOR ALPHA</span>
              <span className="font-plex-mono text-emerald-300">98.4% CONF</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="col-span-2 flex h-24 items-center justify-center rounded-xl border border-dashed border-emerald-400/60 bg-emerald-400/5">
                <span className="font-plex-mono text-xs tracking-wider text-emerald-300">
                  [ HUMAN DETECTED: TRACK #01 ]
                </span>
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-black/40 p-3">
                <span className="font-plex-mono text-[11px] text-white/50">GRANT</span>
                <span className="font-inter text-base font-semibold text-white">₹50,000</span>
                <span className="font-inter text-[11px] text-white/70">Indian Army</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="font-plex-mono rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (project.theme === "botanical-cv") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[42px] bg-[linear-gradient(135deg,#0f291e_0%,#173d2c_55%,#1f5138_100%)] p-8 text-white">
        <div className="flex items-center justify-between">
          <span className="font-plex-mono rounded-full border border-lime-300/30 bg-lime-300/10 px-3.5 py-1 text-xs text-lime-200">
            ConvNeXtV2 + YOLOv26n
          </span>
          <span className="font-plex-mono text-xs text-white/65">RESEARCH PIPELINE</span>
        </div>

        <div className="my-auto grid grid-cols-3 gap-4">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-sm"
            >
              <p className="font-plex-mono text-xs text-lime-200/80">{m.label}</p>
              <p className="font-inter mt-2 text-2xl font-semibold text-white sm:text-3xl">
                {m.value}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="font-plex-mono rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-white/90"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (project.theme === "cobalt-saas") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[42px] bg-[linear-gradient(135deg,#111633_0%,#212d78_52%,#3b4ff5_100%)] p-8 text-white">
        <div className="flex items-center justify-between">
          <span className="font-plex-mono rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs text-white">
            AUTONOMOUS DEAL GOVERNANCE
          </span>
          <span className="font-plex-mono text-xs text-white/75">TypeScript + Prisma</span>
        </div>

        <div className="my-auto rounded-2xl border border-white/20 bg-black/30 p-5 backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-inter text-lg font-medium">DealFlow360 Control Plane</span>
            <span className="font-plex-mono text-xs text-sky-200">Gemini AI Active</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="rounded-xl bg-white/10 p-3">
                <p className="font-plex-mono text-[11px] text-white/70">{m.label}</p>
                <p className="font-inter mt-1 text-sm font-semibold">{m.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="font-plex-mono rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-white"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[42px] bg-[linear-gradient(145deg,#18181b_0%,#27272a_100%)] p-8 text-white">
      <div className="flex items-center justify-between">
        <span className="font-plex-mono rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs text-zinc-200">
          TRANSITOPS FLEET ENGINE
        </span>
        <span className="font-plex-mono text-xs text-zinc-400">PostgreSQL + Zod</span>
      </div>

      <div className="my-auto grid grid-cols-3 gap-3">
        {project.metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <p className="font-plex-mono text-xs text-zinc-400">{m.label}</p>
            <p className="font-inter mt-2 text-lg font-medium text-white">{m.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {project.techStack.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="font-plex-mono rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-zinc-200"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showAllRepos, setShowAllRepos] = useState(false);
  const [repos, setRepos] = useState<GitHubRepoItem[]>([]);
  const [reposSource, setReposSource] = useState<string>("");
  const [reposLoading, setReposLoading] = useState(false);
  const [reposError, setReposError] = useState<string | null>(null);

  useEffect(() => {
    if (!showAllRepos || repos.length > 0) return;
    let cancelled = false;
    setReposLoading(true);
    setReposError(null);

    fetchGitHubRepos()
      .then((res) => {
        if (!cancelled) {
          setRepos(res.repos);
          setReposSource(res.source);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setReposError("Live GitHub repository feed is temporarily unavailable.");
        }
      })
      .finally(() => {
        if (!cancelled) setReposLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [showAllRepos, repos.length]);

  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-[1920px] bg-white px-6 py-16 sm:px-12 lg:px-[133px] lg:py-[100px]"
    >
      {/* Header matching Figma 20:78 */}
      <div className="mb-14 flex flex-col items-start justify-between gap-6 lg:mb-[66px] lg:flex-row lg:items-start">
        <h2 className="font-inter text-[52px] font-medium leading-[1.05] tracking-[-0.03em] text-black sm:text-[78px] xl:text-[100px]">
          Impressive Works
        </h2>
        <p className="font-dm-sans max-w-[428px] text-[17px] font-light uppercase leading-[1.35] text-black sm:text-[20px] xl:text-[22px]">
          Here&apos;s a selection of defence, AI/ML, and full-stack systems built for real-world security, reliability, and scale.
        </p>
      </div>

      {/* 2x2 Projects Grid matching Figma 32:19 */}
      <div className="grid grid-cols-1 gap-x-[40px] gap-y-[48px] lg:grid-cols-2">
        {FEATURED_PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
            className="group flex flex-col gap-[24px]"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(project)}
              className="relative h-[320px] w-full cursor-pointer overflow-hidden rounded-[42px] text-left transition-transform duration-300 group-hover:-translate-y-1 sm:h-[400px] xl:h-[470px]"
            >
              <ProjectVisualCanvas project={project} />
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Inspect ${project.shortTitle}`}
                className="flex h-[56px] w-[56px] shrink-0 cursor-pointer items-center justify-center transition-transform duration-300 group-hover:translate-x-1"
              >
                <div className="rotate-44">
                  <img
                    src={arrowUpLeftCardSvg}
                    alt=""
                    width={48}
                    height={48}
                    className="h-[44px] w-[44px] sm:h-[48px] sm:w-[48px]"
                  />
                </div>
              </button>
              <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="font-inter cursor-pointer truncate text-left text-[26px] font-normal text-black transition-opacity hover:opacity-75 sm:text-[34px] xl:text-[40px]"
                >
                  {project.shortTitle}
                </button>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.shortTitle} on GitHub`}
                  className="shrink-0 rounded-full border border-[#e5e5e5] p-2.5 text-black transition hover:border-black hover:bg-black hover:text-white"
                >
                  <Github className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Explore More Pill Button matching Figma 32:15 */}
      <div className="mt-16 flex flex-col items-center">
        <button
          type="button"
          onClick={() => setShowAllRepos((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-3 rounded-[37px] border border-[#aeaeae] px-[34px] py-[13px] text-[20px] font-normal text-black transition hover:border-black hover:bg-black hover:text-white"
        >
          <span className="h-[10px] w-[10px] rounded-full bg-current" />
          <span>{showAllRepos ? "Hide GitHub Index" : "Explore more"}</span>
        </button>
      </div>

      {/* Live GitHub Repositories Drawer */}
      <AnimatePresence>
        {showAllRepos && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-12 rounded-[32px] border border-[#e5e5e5] bg-[#fafafa] p-6 sm:p-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-inter text-2xl font-medium text-black">
                    Public GitHub Repositories
                  </h3>
                  <p className="font-dm-sans text-sm text-[#616161]">
                    Retrieved from github.com/aashishh4323{" "}
                    {reposSource ? `(${reposSource})` : ""}
                  </p>
                </div>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-plex-mono inline-flex items-center gap-2 rounded-full border border-[#aeaeae] bg-white px-4 py-2 text-xs text-black transition hover:border-black"
                >
                  Open GitHub Profile <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {reposLoading && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-36 animate-pulse rounded-2xl border border-[#e5e5e5] bg-white p-5"
                    />
                  ))}
                </div>
              )}

              {reposError && (
                <p className="font-dm-sans rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                  {reposError}
                </p>
              )}

              {!reposLoading && !reposError && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {repos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col justify-between rounded-2xl border border-[#e5e5e5] bg-white p-5 transition hover:border-black"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-inter truncate text-base font-medium text-black">
                            {repo.name}
                          </h4>
                          <ExternalLink className="h-4 w-4 shrink-0 text-[#616161]" />
                        </div>
                        <p className="font-dm-sans mt-2 line-clamp-2 text-sm text-[#616161]">
                          {repo.description || "Public repository by Ashish Kumar."}
                        </p>
                      </div>
                      <div className="font-plex-mono mt-4 flex items-center justify-between text-xs text-[#616161]">
                        <span>{repo.language || "Multi-stack"}</span>
                        <span className="inline-flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3.5 w-3.5" /> {repo.stargazers_count}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="h-3.5 w-3.5" /> {repo.forks_count}
                          </span>
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Architecture Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[32px] bg-white p-6 shadow-2xl sm:p-10"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-plex-mono inline-flex items-center gap-1.5 rounded-full bg-[#f3f4f6] px-3 py-1 text-xs text-[#374151]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#3B4FF5]" />
                    {selectedProject.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="font-inter mt-3 text-2xl font-semibold text-black sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="font-dm-sans mt-1 text-base text-[#616161]">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="cursor-pointer rounded-full border border-[#e5e5e5] p-2 text-black transition hover:bg-black hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {selectedProject.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-[#e5e5e5] bg-[#fafafa] p-4"
                  >
                    <p className="font-plex-mono text-xs text-[#616161]">{metric.label}</p>
                    <p className="font-inter mt-1 text-lg font-semibold text-black">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="font-dm-sans mt-6 text-base leading-relaxed text-[#222]">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="font-plex-mono text-xs uppercase tracking-wider text-[#616161]">
                  Engineering Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="font-dm-sans flex items-start gap-2.5 text-sm leading-relaxed text-[#333]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B4FF5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-plex-mono rounded-full border border-[#e5e5e5] bg-[#fafafa] px-3 py-1 text-xs text-black"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-[#e5e5e5] pt-6">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3B4FF5]"
                >
                  <Github className="h-4 w-4" />
                  View Repository on GitHub
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
