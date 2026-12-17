import {
  Briefcase,
  Code2,
  FileText,
  FolderGit2,
  Github,
  Home,
  Mail,
} from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

interface NavbarProps {
  onOpenResume: () => void;
  activeSection: string;
}

export function TopBrandBar() {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-[1797px] flex-col items-start justify-between gap-4 px-6 pt-8 text-white md:flex-row md:items-start md:px-12 lg:px-[61px] lg:pt-[37px]">
      <a
        href="#hero"
        className="font-inter text-[18px] font-medium tracking-tight text-white transition-opacity hover:opacity-80 md:text-[20px]"
      >
        {PERSONAL_INFO.handle}
      </a>
      <p className="font-inter max-w-[600px] text-[15px] font-light leading-[1.45] text-white/95 md:text-right md:text-[18px] lg:text-[20px]">
        {PERSONAL_INFO.heroSubtagline}
      </p>
    </header>
  );
}

export function FloatingDock({ onOpenResume, activeSection }: NavbarProps) {
  const navItems = [
    { id: "hero", label: "Home", href: "#hero", icon: Home },
    { id: "skills", label: "Skills", href: "#skills", icon: Code2 },
    { id: "projects", label: "Projects", href: "#projects", icon: FolderGit2 },
    { id: "experience", label: "Experience", href: "#experience", icon: Briefcase },
  ];

  return (
    <nav
      aria-label="Primary portfolio dock"
      className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2"
    >
      <div className="flex items-center gap-2 rounded-[22px] border border-white/25 bg-black/75 px-3 py-2.5 shadow-2xl backdrop-blur-xl sm:gap-2.5 sm:px-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-label={item.label}
              title={item.label}
              className={`group relative flex h-11 w-11 items-center justify-center rounded-[14px] transition-all duration-200 sm:h-[50px] sm:w-[50px] ${
                isActive
                  ? "bg-white text-black shadow-sm"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} />
              <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-black px-2 py-1 text-xs font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100">
                {item.label}
              </span>
            </a>
          );
        })}

        <button
          type="button"
          onClick={onOpenResume}
          aria-label="View and Download Resume"
          title="Resume PDF"
          className="group relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-[14px] bg-white/10 text-white transition-all duration-200 hover:bg-white/20 sm:h-[50px] sm:w-[50px]"
        >
          <FileText className="h-5 w-5" strokeWidth={1.75} />
          <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-black px-2 py-1 text-xs font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100">
            Resume
          </span>
        </button>

        <a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Profile"
          title="GitHub"
          className="group relative flex h-11 w-11 items-center justify-center rounded-[14px] bg-white/10 text-white transition-all duration-200 hover:bg-white/20 sm:h-[50px] sm:w-[50px]"
        >
          <Github className="h-5 w-5" strokeWidth={1.75} />
          <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-black px-2 py-1 text-xs font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100">
            GitHub
          </span>
        </a>

        <a
          href="#contact"
          aria-label="Contact Ashish"
          title="Contact"
          className={`group relative flex h-11 w-11 items-center justify-center rounded-[14px] transition-all duration-200 sm:h-[50px] sm:w-[50px] ${
            activeSection === "contact"
              ? "bg-[#3B4FF5] text-white"
              : "bg-[#3B4FF5]/90 text-white hover:bg-[#3B4FF5]"
          }`}
        >
          <Mail className="h-5 w-5" strokeWidth={1.75} />
          <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-black px-2 py-1 text-xs font-medium text-white opacity-0 shadow transition-opacity group-hover:opacity-100">
            Contact
          </span>
        </a>
      </div>
    </nav>
  );
}
