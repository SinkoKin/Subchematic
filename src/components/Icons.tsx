import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function ArrowUpRight(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path d="M4 12L12 4M12 4H5.5M12 4V10.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg viewBox="0 0 24 16" fill="none" aria-hidden="true" {...props}>
      <path d="M0 8H22M22 8L15 1M22 8L15 15" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function ArrowDown(props: IconProps) {
  return (
    <svg viewBox="0 0 16 24" fill="none" aria-hidden="true" {...props}>
      <path d="M8 0V22M8 22L1 15M8 22L15 15" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M7 4.5L20 12L7 19.5V4.5Z" fill="currentColor" />
    </svg>
  );
}

export function PauseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="6" y="4" width="4" height="16" fill="currentColor" />
      <rect x="14" y="4" width="4" height="16" fill="currentColor" />
    </svg>
  );
}

export function VolumeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M4 9H8L13 4V20L8 15H4V9Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M17 8C19 10 19 14 17 16" stroke="currentColor" strokeWidth="1.4" />
      <path d="M19.5 5.5C23 9 23 15 19.5 18.5" stroke="currentColor" strokeWidth="1.4" opacity=".5" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path d="M3 3L17 17M17 3L3 17" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function ChevronLeft(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M15 4L7 12L15 20" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function ChevronRight(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M9 4L17 12L9 20" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
