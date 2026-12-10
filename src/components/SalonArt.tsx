import { cn } from '../utils/cn';

interface IllustrationProps {
  className?: string;
}

export function ScissorsDoodle({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      <circle cx="22" cy="24" r="9.5" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="22" cy="56" r="9.5" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M30 29L68 53M30 51L68 27"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="43" cy="40" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function BrushDoodle({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      <ellipse
        cx="46"
        cy="28"
        rx="18"
        ry="22"
        transform="rotate(28 46 28)"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path d="M35 45L19 69" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="44" cy="22" r="1.4" fill="currentColor" />
      <circle cx="52" cy="25" r="1.4" fill="currentColor" />
      <circle cx="40" cy="30" r="1.4" fill="currentColor" />
      <circle cx="49" cy="33" r="1.4" fill="currentColor" />
      <circle cx="55" cy="18" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function CombDoodle({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 96 44"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      <path
        d="M8 14C8 9.5 11.5 6 16 6H80C84.5 6 88 9.5 88 14V18H8V14Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M16 18V36M24 18V36M32 18V36M40 18V36M48 18V36M56 18V36M64 18V36M72 18V36M80 18V36"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LipstickDoodle({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 96"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      <rect
        x="20"
        y="48"
        width="24"
        height="36"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <rect
        x="23"
        y="36"
        width="18"
        height="12"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M25 36V19C25 14 39 8 39 16V36"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HairWaveLineArt({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 180 48"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      <path
        d="M6 26C32 8 58 40 88 22C116 5 142 38 174 16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 36C42 18 68 46 98 28C126 12 150 40 172 26"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

export function MirrorDoodle({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 96"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      <path
        d="M12 36C12 19 21 8 32 8C43 8 52 19 52 36V76C52 83 43 88 32 88C21 88 12 83 12 76V36Z"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M19 36C19 24 25 17 32 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M23 54L36 41M26 62L42 46"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export function BotanicalSprig({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 90 110"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      <path
        d="M46 100C45 72 48 44 56 14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M46 76C32 72 22 62 19 50C31 51 41 60 46 76Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M48 56C61 52 72 43 75 30C63 32 52 41 48 56Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M51 36C39 32 30 23 28 12C39 14 48 23 51 36Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FloralDoodle({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      <path
        d="M40 24C44 12 56 12 52 24C64 20 68 32 56 36C66 44 58 56 46 48C48 60 34 62 34 48C22 54 14 42 24 34C12 30 16 18 28 22C24 12 36 10 40 24Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle
        cx="40"
        cy="34"
        r="5"
        fill="currentColor"
        fillOpacity="0.45"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M40 50V72" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function SparkleAccent({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      <path
        d="M20 2C21.2 12.8 27.2 18.8 38 20C27.2 21.2 21.2 27.2 20 38C18.8 27.2 12.8 21.2 2 20C12.8 18.8 18.8 12.8 20 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BrushUnderline({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 20"
      fill="none"
      preserveAspectRatio="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      <path
        d="M4 13C62 4 152 3 236 11"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WatercolorStroke({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 280 42"
      fill="none"
      preserveAspectRatio="none"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      <path
        d="M12 24C58 10 144 8 228 16C252 18 268 20 272 24C244 33 148 36 62 32C32 30 10 29 12 24Z"
        fill="currentColor"
        fillOpacity="0.28"
      />
    </svg>
  );
}
