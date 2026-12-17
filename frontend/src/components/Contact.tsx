import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send, ShieldAlert } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";
import { ApiError, submitContact } from "../lib/api";

export function Contact() {
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setSubmitting(true);

    try {
      const res = await submitContact({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
        website,
      });
      setStatusMsg({
        type: "success",
        text: res.message || "Inquiry received securely. Thank you for reaching out!",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      const msg =
        err instanceof ApiError
          ? err.message
          : "Unable to reach the API server right now. Please email ashishkeshri4323@gmail.com directly.";
      setStatusMsg({ type: "error", text: msg });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-[1920px] bg-white px-6 py-20 sm:px-12 lg:px-[133px] lg:py-[90px]"
    >
      {/* Exact Figma 47:60 CTA Composition */}
      <div className="relative">
        <div className="max-w-[810px]">
          <p className="font-plex-mono text-[18px] font-normal text-black sm:text-[20px]">
            That&apos;s all for now.
          </p>
          <h2 className="font-inter mt-2 text-[44px] font-normal leading-[1.12] tracking-[-0.02em] text-black sm:text-[62px] lg:text-[77px]">
            Got a project in mind?
            <br />
            Let’s talk
          </h2>
        </div>

        {/* Horizontal Divider + Cobalt Blue Circular CTA Button */}
        <div className="relative my-16 flex items-center lg:my-20">
          <div className="h-[1px] w-full bg-[#bdbdbd]" />
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setFormOpen((prev) => !prev)}
            className="font-inter absolute right-4 flex h-[170px] w-[170px] cursor-pointer items-center justify-center rounded-full bg-[#3B4FF5] text-[19px] font-normal text-white shadow-xl transition-colors hover:bg-[#2d3fe0] sm:right-12 sm:h-[220px] sm:w-[220px] sm:text-[22px] lg:right-[180px] lg:h-[278px] lg:w-[278px] lg:text-[24px]"
          >
            {formOpen ? "Close form" : "Get in touch"}
          </motion.button>
        </div>

        {/* Email & Phone Row matching Figma 52:27 */}
        <div className="flex flex-col gap-8 pt-6 sm:flex-row sm:gap-[57px]">
          <div className="min-w-[260px]">
            <p className="font-inter text-[16px] text-[#7e7e7e]">Email:</p>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="font-inter mt-1 inline-block text-[20px] font-normal text-black transition hover:text-[#3B4FF5] sm:text-[24px]"
            >
              {PERSONAL_INFO.email}
            </a>
          </div>
          <div className="min-w-[260px]">
            <p className="font-inter text-[16px] text-[#7e7e7e]">Phone</p>
            <a
              href="tel:+919263012471"
              className="font-inter mt-1 inline-block text-[20px] font-normal text-black transition hover:text-[#3B4FF5] sm:text-[24px]"
            >
              {PERSONAL_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Rate-Limited Contact Form */}
      <AnimatePresence>
        {formOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <form
              onSubmit={handleSubmit}
              className="mt-14 max-w-3xl rounded-[32px] border border-[#e5e5e5] bg-[#fafafa] p-6 sm:p-10"
            >
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-inter text-2xl font-medium text-black">
                    Send a Direct Message
                  </h3>
                  <p className="font-dm-sans text-sm text-[#616161]">
                    Validated, sanitized, and rate-limited via FastAPI.
                  </p>
                </div>
              </div>

              {/* Honeypot field hidden from real users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-plex-mono mb-2 block text-xs uppercase tracking-wider text-[#616161]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-[#d4d4d4] bg-white px-4 py-3 text-base text-black outline-none transition focus:border-[#3B4FF5]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-plex-mono mb-2 block text-xs uppercase tracking-wider text-[#616161]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-2xl border border-[#d4d4d4] bg-white px-4 py-3 text-base text-black outline-none transition focus:border-[#3B4FF5]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="font-plex-mono mb-2 block text-xs uppercase tracking-wider text-[#616161]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={160}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship, AI/ML research, or engineering collaboration"
                  className="w-full rounded-2xl border border-[#d4d4d4] bg-white px-4 py-3 text-base text-black outline-none transition focus:border-[#3B4FF5]"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="font-plex-mono mb-2 block text-xs uppercase tracking-wider text-[#616161]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  minLength={10}
                  maxLength={3000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share project context, timeline, or role details..."
                  className="w-full rounded-2xl border border-[#d4d4d4] bg-white px-4 py-3 text-base text-black outline-none transition focus:border-[#3B4FF5]"
                />
              </div>

              {statusMsg && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-2xl border p-4 text-sm ${
                    statusMsg.type === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                      : "border-rose-200 bg-rose-50 text-rose-900"
                  }`}
                >
                  {statusMsg.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{statusMsg.text}</span>
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#3B4FF5] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
