/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import logoSrc from '../assets/dywebix-logo.png';

// The supplied artwork is a single horizontal lockup on a white plate. The
// "dw" mark sits in this region of the 690x522 source, so the square variant
// crops to it rather than shipping a second file.
const SRC_W = 690;
const SRC_H = 522;

/**
 * Region of the source artwork holding just the "dw" glyph, in source pixels.
 * Exported so anything else that needs the mark alone — the 3D badge texture,
 * for one — crops from the same numbers instead of guessing its own.
 */
export const LOGO_MARK_CROP = { x: 58, y: 177, w: 219, h: 151 };

const MARK = LOGO_MARK_CROP;

interface LogoProps {
  /** 'mark' = square dw glyph only, 'full' = whole dywebix lockup. */
  variant?: 'mark' | 'full';
  /** Rendered size in px — box edge for 'mark', height for 'full'. */
  size?: number;
  className?: string;
}

/**
 * The Dywebix Technologies logo. `mix-blend-multiply` drops the artwork's white plate
 * onto the site's #F8F9FA background without needing a cut-out PNG.
 */
export function Logo({ variant = 'mark', size = 36, className = '' }: LogoProps) {
  if (variant === 'full') {
    return (
      <span role="img" aria-label="Dywebix Technologies"
        className={`inline-flex shrink-0 items-center gap-2 text-left text-slate-950 ${className}`}>
        <span aria-hidden="true"><Logo variant="mark" size={size + 6} /></span>
        <span className="flex flex-col font-display leading-none">
          <span className="text-[20px] font-bold tracking-tight">Dywebix</span>
          <span className="mt-1 text-[9px] uppercase font-semibold tracking-[0.17em] text-blue-700">Technologies</span>
        </span>
      </span>
    );
  }

  // Scale so the cropped mark's longest edge fills the square box.
  const scale = size / Math.max(MARK.w, MARK.h);

  return (
    <span
      role="img"
      aria-label="Dywebix Technologies"
      style={{
        width: size,
        height: size,
        backgroundImage: `url(${logoSrc})`,
        backgroundSize: `${SRC_W * scale}px ${SRC_H * scale}px`,
        backgroundPosition: `${-MARK.x * scale + (size - MARK.w * scale) / 2}px ${
          -MARK.y * scale + (size - MARK.h * scale) / 2
        }px`,
        backgroundRepeat: 'no-repeat',
      }}
      className={`inline-block shrink-0 mix-blend-multiply ${className}`}
    />
  );
}
