import { lazy, Suspense, useEffect, useState } from "react";
import { About } from "./components/About";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Hero } from "./components/Hero";
import { FloatingDock } from "./components/Navbar";
import { useRealtimeStatus } from "./hooks/useRealtimeStatus";

const Projects = lazy(() =>
  import("./components/Projects").then((m) => ({ default: m.Projects }))
);
const Skills = lazy(() =>
  import("./components/Skills").then((m) => ({ default: m.Skills }))
);
const Experience = lazy(() =>
  import("./components/Experience").then((m) => ({ default: m.Experience }))
);
const Education = lazy(() =>
  import("./components/Education").then((m) => ({ default: m.Education }))
);
const Achievements = lazy(() =>
  import("./components/Achievements").then((m) => ({ default: m.Achievements }))
);
const Certifications = lazy(() =>
  import("./components/Certifications").then((m) => ({ default: m.Certifications }))
);
const ResumeSection = lazy(() =>
  import("./components/ResumeModal").then((m) => ({ default: m.ResumeSection }))
);
const ResumeModal = lazy(() =>
  import("./components/ResumeModal").then((m) => ({ default: m.ResumeModal }))
);
const Contact = lazy(() =>
  import("./components/Contact").then((m) => ({ default: m.Contact }))
);
const Footer = lazy(() =>
  import("./components/Footer").then((m) => ({ default: m.Footer }))
);

function SectionFallback() {
  return (
    <div className="mx-auto w-full max-w-[1920px] px-6 py-16 sm:px-12 lg:px-[133px]">
      <div className="h-48 animate-pulse rounded-[32px] bg-[#f5f5f5]" />
    </div>
  );
}

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const telemetry = useRealtimeStatus();

  useEffect(() => {
    const sections = ["hero", "about", "projects", "skills", "experience", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px" }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-white text-black">
        <main>
          <Hero />
          <About onOpenResume={() => setResumeOpen(true)} />

          <Suspense fallback={<SectionFallback />}>
            <Projects />
            <Skills />
            <Experience />
            <Education />
            <Achievements />
            <Certifications />
            <ResumeSection onOpen={() => setResumeOpen(true)} />
            <Contact />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer telemetry={telemetry} />
          <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </Suspense>

        <FloatingDock
          activeSection={activeSection}
          onOpenResume={() => setResumeOpen(true)}
        />
      </div>
    </ErrorBoundary>
  );
}

export default App;
