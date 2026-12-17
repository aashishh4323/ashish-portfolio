import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { getResumeDownloadUrl, getResumeViewUrl } from "../lib/api";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeSection({ onOpen }: { onOpen: () => void }) {
  const staticPdfUrl = `/${PERSONAL_INFO.resumeFilename}`;

  return (
    <section
      id="resume"
      className="mx-auto w-full max-w-[1920px] bg-white px-6 py-12 sm:px-12 lg:px-[133px]"
    >
      <div className="flex flex-col items-start justify-between gap-6 rounded-[32px] border border-[#e5e5e5] bg-[#fafafa] p-8 sm:flex-row sm:items-center sm:p-12">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-black text-white">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <p className="font-plex-mono text-xs uppercase tracking-widest text-[#616161]">
              Curriculum Vitae
            </p>
            <h3 className="font-inter mt-1 text-2xl font-medium text-black">
              {PERSONAL_INFO.resumeFilename}
            </h3>
            <p className="font-dm-sans mt-1 text-sm text-[#616161]">
              View inline or download the verified PDF resume directly.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#aeaeae] bg-white px-6 py-3 text-sm font-medium text-black transition hover:border-black"
          >
            <ExternalLink className="h-4 w-4" />
            View Resume
          </button>
          <a
            href={getResumeDownloadUrl()}
            onClick={(e) => {
              // If backend isn't running in static preview, allow direct fallback download attribute
              if (window.location.protocol === "file:") {
                e.preventDefault();
              }
            }}
            download={PERSONAL_INFO.resumeFilename}
            className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-[#3B4FF5]"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>
          <a
            href={staticPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sr-only"
          >
            Direct PDF
          </a>
        </div>
      </div>
    </section>
  );
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const viewUrl = getResumeViewUrl();
  const downloadUrl = getResumeDownloadUrl();
  const fallbackStaticUrl = `/${PERSONAL_INFO.resumeFilename}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Resume PDF Viewer"
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e5e5] px-6 py-4">
              <div>
                <h3 className="font-inter text-lg font-semibold text-black">
                  {PERSONAL_INFO.resumeFilename}
                </h3>
                <p className="font-dm-sans text-xs text-[#616161]">
                  Ashish Kumar — B.Tech CSE, NIST University
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={downloadUrl}
                  download={PERSONAL_INFO.resumeFilename}
                  className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-xs font-medium text-white transition hover:bg-[#3B4FF5]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                <a
                  href={fallbackStaticUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#d4d4d4] px-4 py-2 text-xs font-medium text-black transition hover:border-black"
                >
                  Open Tab <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="cursor-pointer rounded-full border border-[#e5e5e5] p-2 text-black transition hover:bg-black hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-[#f3f3f3]">
              <object
                data={viewUrl}
                type="application/pdf"
                className="h-full w-full"
              >
                <iframe
                  title="Ashish Kumar Resume"
                  src={fallbackStaticUrl}
                  className="h-full w-full border-0"
                />
              </object>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
