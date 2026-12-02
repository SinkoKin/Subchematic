import type { ReactNode } from 'react';
import { SectionHeader, SplitLines } from './Brand';

type PageHeroProps = {
  index: string;
  label: string;
  meta?: string;
  lines: ReactNode[];
  description: ReactNode;
  stats?: { label: string; value: string }[];
  titleClassName?: string;
  children?: ReactNode;
};

export function PageHero({
  index,
  label,
  meta,
  lines,
  description,
  stats,
  titleClassName = '',
  children,
}: PageHeroProps) {
  return (
    <header className="page-hero">
      <SectionHeader index={index} label={label} meta={meta} />
      <div className="page-hero__main">
        <SplitLines
          as="h1"
          className={`page-hero__title ${titleClassName}`.trim()}
          lines={lines}
        />
        <div className="page-hero__aside">
          <p className="page-hero__description" data-reveal>
            {description}
          </p>
          {stats && (
            <dl className="page-hero__stats" data-reveal-group>
              {stats.map((stat) => (
                <div key={stat.label} data-reveal-item>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
      {children}
    </header>
  );
}
