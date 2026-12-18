export default function ContactSection({ isVisible }) {
  return (
    <section
      className={`screen-section relative flex flex-col justify-between pt-24 overflow-hidden${isVisible ? ' is-visible' : ''}`}
      data-screen="04"
      id="screen-04"
    >
      <div className="reveal-perspective flex-1 flex flex-col justify-center items-center px-6 text-center max-w-[1200px] w-full mx-auto">
        <span className="font-label-sm text-label-sm text-primary mb-4">04 // CONTACT</span>
        <h2 className="font-headline-lg-mobile md:font-display-lg text-headline-lg-mobile md:text-display-lg text-on-surface max-w-2xl">
          Let's build something extraordinary
        </h2>
        <a
          className="mt-8 inline-flex items-center gap-3 bg-inverse-surface text-inverse-on-surface hover:bg-primary-container hover:text-on-primary-container font-label-lg text-label-lg px-6 py-3 rounded-lg transition-colors duration-200 active:scale-95 transition-transform duration-150"
          href="mailto:hello@gurlalsingh.dev"
        >
          <span>hello@gurlalsingh.dev</span>
          <span className="material-symbols-outlined text-base" data-icon="arrow_forward">arrow_forward</span>
        </a>
        <div className="mt-8 flex items-center gap-6">
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="https://github.com" rel="noopener noreferrer" target="_blank">GitHub</a>
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="https://linkedin.com" rel="noopener noreferrer" target="_blank">LinkedIn</a>
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200" href="https://x.com" rel="noopener noreferrer" target="_blank">X/Twitter</a>
        </div>
      </div>

      {/* Minimal Footer */}
      <footer className="bg-surface dark:bg-surface border-t border-outline-variant dark:border-outline-variant w-full">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-[1200px] mx-auto px-6 py-8 w-full gap-4">
          <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-on-surface-variant">
            © 2025 Gurlal Singh. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a className="font-label-sm text-label-sm text-on-surface-variant dark:text-on-surface-variant hover:text-on-surface dark:hover:text-on-surface transition-colors duration-200 active:scale-95 transition-transform duration-150" href="https://github.com" rel="noopener noreferrer" target="_blank">GitHub</a>
            <a className="font-label-sm text-label-sm text-on-surface-variant dark:text-on-surface-variant hover:text-on-surface dark:hover:text-on-surface transition-colors duration-200 active:scale-95 transition-transform duration-150" href="https://linkedin.com" rel="noopener noreferrer" target="_blank">LinkedIn</a>
            <a className="font-label-sm text-label-sm text-on-surface-variant dark:text-on-surface-variant hover:text-on-surface dark:hover:text-on-surface transition-colors duration-200 active:scale-95 transition-transform duration-150" href="mailto:hello@gurlalsingh.dev">Email</a>
          </div>
        </div>
      </footer>
    </section>
  );
}
