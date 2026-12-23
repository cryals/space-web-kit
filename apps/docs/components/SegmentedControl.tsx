import { useRef, type ReactNode } from 'react';
import { useSlidingIndicator } from '@swk/components';

export interface SegmentedOption<T extends string> {
  id: T;
  label: ReactNode;
  title?: string;
}

interface SegmentedControlProps<T extends string> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  className?: string;
}

/**
 * M3 Expressive Segmented Control with a floating spring-animated active pill.
 * Mirrors S&box Yoga Flexbox sliding highlight 1:1 (pure transform + width/height).
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className,
}: SegmentedControlProps<T>) {
  const trackRef = useRef<HTMLDivElement>(null);
  const indicator = useSlidingIndicator(trackRef, value, '.docs-segmented__btn.is-active', [
    options.length,
  ]);

  return (
    <div
      ref={trackRef}
      role="group"
      aria-label={ariaLabel}
      className={[
        'docs-segmented',
        indicator.ready && 'has-indicator',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        className={[
          'docs-segmented__indicator',
          indicator.animated && 'is-animated',
        ]
          .filter(Boolean)
          .join(' ')}
        style={indicator.style}
        aria-hidden="true"
      />
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          title={opt.title}
          aria-pressed={value === opt.id}
          className={`docs-segmented__btn ${value === opt.id ? 'is-active' : ''}`}
          onClick={() => onChange(opt.id)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
