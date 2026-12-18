import { NAV_SCREENS } from '../data/portfolio.js';

const LABELS = {
  'screen-01': '01',
  'screen-02': '02',
  'screen-03': '03',
  'screen-04': '04',
};

export default function SectionIndicator({ activeScreen, onNavigate }) {
  return (
    <aside
      aria-label="Section Indicator"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 hidden md:flex flex-row items-center gap-6"
    >
      {NAV_SCREENS.map((target) => {
        const isActive = activeScreen === target;
        return (
          <button
            className="side-dot nav-scroll-trigger group flex items-center gap-2 focus:outline-none"
            data-target={target}
            key={target}
            onClick={() => onNavigate(target)}
            type="button"
          >
            <span
              className={`side-label font-label-sm text-label-sm ${
                isActive
                  ? 'text-primary'
                  : 'text-on-surface-variant group-hover:text-on-surface'
              } transition-colors duration-200`}
            >
              {LABELS[target]}
            </span>
            <span
              className={`side-pill ${
                isActive
                  ? 'w-4 h-0.5 bg-primary'
                  : 'w-2 h-0.5 bg-outline-variant group-hover:bg-on-surface-variant'
              } transition-all duration-300 rounded-full`}
            />
          </button>
        );
      })}
    </aside>
  );
}
