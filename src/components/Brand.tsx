import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from './Icons';

type WordmarkProps = {
  className?: string;
  withRegistered?: boolean;
};

export function Wordmark({ className = '', withRegistered = true }: WordmarkProps) {
  return (
    <span className={`wordmark ${className}`} role="img" aria-label="Subschematic">
      <span aria-hidden="true">SUBSCHEMAT</span>
      <span className="wordmark__i" aria-hidden="true">
        <i />
        <i />
      </span>
      <span aria-hidden="true">C</span>
      {withRegistered && (
        <sup className="wordmark__reg" aria-hidden="true">
          ®
        </sup>
      )}
    </span>
  );
}

type ActionProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'outline' | 'lime' | 'light' | 'bare';
  className?: string;
  arrow?: boolean;
  magnetic?: boolean;
  ariaLabel?: string;
  download?: boolean;
};

export function Action({
  children,
  to,
  href,
  onClick,
  variant = 'outline',
  className = '',
  arrow = true,
  magnetic = false,
  ariaLabel,
  download,
}: ActionProps) {
  const classes = `action action--${variant} ${className}`.trim();
  const content = (
    <>
      <span className="action__label">{children}</span>
      {arrow && <ArrowUpRight className="action__arrow" />}
    </>
  );
  const magneticProps = magnetic ? { 'data-magnetic': '' } : {};

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel} {...magneticProps}>
        {content}
      </Link>
    );
  }
  if (href) {
    const external = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer noopener' : undefined}
        download={download}
        {...magneticProps}
      >
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} onClick={onClick} aria-label={ariaLabel} {...magneticProps}>
      {content}
    </button>
  );
}

type TextLinkProps = {
  to?: string;
  href?: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

export function TextLink({ to, href, children, className = '', onClick }: TextLinkProps) {
  const classes = `text-link ${className}`.trim();
  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        <span>{children}</span>
        <ArrowUpRight />
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={classes}
      target="_blank"
      rel="noreferrer noopener"
      onClick={onClick}
    >
      <span>{children}</span>
      <ArrowUpRight />
    </a>
  );
}

export function SectionHeader({
  index,
  label,
  meta,
  light = false,
}: {
  index: string;
  label: string;
  meta?: string;
  light?: boolean;
}) {
  return (
    <header className={`section-head ${light ? 'section-head--light' : ''}`} data-reveal>
      <span className="section-head__index">{index}</span>
      <span className="section-head__label">{label}</span>
      {meta && <span className="section-head__meta">{meta}</span>}
      <span className="section-head__rule" aria-hidden="true" />
    </header>
  );
}

export function SplitLines({
  lines,
  className = '',
  as = 'h2',
}: {
  lines: ReactNode[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
}) {
  const Tag = as;
  return (
    <Tag className={`split-lines ${className}`.trim()}>
      {lines.map((line, index) => (
        <span className="line-mask" data-line-mask key={index}>
          <span className="line-inner" data-line>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
