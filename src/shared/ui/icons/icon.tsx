import type { Child } from 'hono/jsx';

export interface IconProps {
  class?: string;
}

interface SvgIconProps extends IconProps {
  width: number;
  height: number;
  children: Child;
}

/** Decorative inline SVG: painted with `currentColor`, hidden from assistive tech. */
export const SvgIcon = ({ width, height, class: className, children }: SvgIconProps) => (
  <svg
    class={className}
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox={`0 0 ${width} ${height}`}
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);
