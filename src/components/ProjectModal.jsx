import { useEffect, useRef } from "react";
import gsap from "gsap";

// A pop-up window with a project's details. <dialog> handles focus and the Esc key for us.
export default function ProjectModal({ project, color, onClose }) {
  const dialog = useRef(null);
  const hasLinks = Boolean(project.live || project.github);

  useEffect(() => {
    const el = dialog.current;
    // Remember the poster that opened this, so keyboard users land back on it afterwards.
    const opener = document.activeElement;
    el.showModal();

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(el, { y: 30, scale: 0.94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: "power3.out" });
      gsap.fromTo(
        el.querySelectorAll(".modal-reveal"),
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.07, delay: 0.15, ease: "power3.out" },
      );
    }

    return () => {
      el.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  // Clicking the dark area outside the window closes it.
  const handleClick = (event) => {
    if (event.target === dialog.current) onClose();
  };

  // Esc fires "cancel". Let React decide when to close, so the state stays in step.
  const handleCancel = (event) => {
    event.preventDefault();
    onClose();
  };

  return (
    <dialog
      ref={dialog}
      onClick={handleClick}
      onCancel={handleCancel}
      aria-labelledby="project-modal-title"
      className="m-auto max-h-[90svh] w-[min(92vw,40rem)] overflow-y-auto rounded-2xl bg-surface p-0 text-white backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <div className={`relative bg-linear-to-b ${color} to-surface px-6 pb-6 pt-14 md:px-10`}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/40 transition-colors hover:bg-black/70"
        >
          ✕
        </button>

        <p className="modal-reveal text-xs font-semibold uppercase tracking-[0.3em]">A Original</p>
        <h2 id="project-modal-title" className="modal-reveal mt-2 font-display text-5xl leading-none md:text-6xl">
          {project.title}
        </h2>
        <p className="modal-reveal mt-2 text-xs uppercase tracking-[0.3em] text-white/80">{project.tagline}</p>
      </div>

      <div className="space-y-6 px-6 pb-8 md:px-10">
        <p className="modal-reveal text-muted">{project.description}</p>

        {project.tech.length > 0 && (
          <ul className="modal-reveal flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <li key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">
                {item}
              </li>
            ))}
          </ul>
        )}

        {hasLinks ? (
          <div className="modal-reveal flex flex-wrap gap-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-night transition-colors hover:bg-white/80"
              >
                ▶ Watch Live
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-white/15 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/25"
              >
                GitHub ↗
              </a>
            )}
          </div>
        ) : (
          <div className="modal-reveal flex items-center gap-4 rounded-xl border border-accent/40 bg-accent/10 p-4">
            <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-accent" />
            </span>
            <div>
              <p className="font-display text-3xl leading-none">Live soon!</p>
              <p className="mt-1 text-sm text-muted">This Original is still in production. Check back soon.</p>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}