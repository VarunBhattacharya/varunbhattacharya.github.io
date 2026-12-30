import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export interface TabDef {
  label: string;
  content: ReactNode;
}

interface Props {
  tabs: TabDef[];
  /** Index of the tab that is open first. */
  initial?: number;
}

/**
 * Accessible tab bar + panel (WAI-ARIA tabs pattern):
 * click or use the left/right arrow keys to switch.
 */
export default function Tabs({ tabs, initial = 0 }: Props) {
  const [active, setActive] = useState(initial);
  const uid = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent, i: number) {
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
    if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      buttons.current[next]?.focus();
    }
  }

  return (
    <>
      <div className="tab-bar" role="tablist">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => { buttons.current[i] = el; }}
            type="button"
            role="tab"
            id={`${uid}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${uid}-panel`}
            tabIndex={i === active ? 0 : -1}
            className={`tab-btn${i === active ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="tab-panel" role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${active}`} tabIndex={0}>
        {tabs[active].content}
      </div>
    </>
  );
}
