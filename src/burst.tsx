import type { CSSProperties } from 'react';

/** A short burst of pixels when a lesson is finished. */
export function Burst() {
  return (
    <div className="burst" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => {
        const angle = Math.PI * (1 + i / 21);
        const far = 90 + (i * 47) % 90;
        return <i key={i} style={{ '--x': `${Math.round(Math.cos(angle) * far)}px`, '--y': `${Math.round(Math.sin(angle) * far)}px`, animationDelay: `${(i * 13) % 90}ms` } as CSSProperties} />;
      })}
    </div>
  );
}
