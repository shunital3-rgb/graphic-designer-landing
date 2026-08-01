import { useId } from "react";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

/**
 * מונוגרמה — SVG עם viewBox בלבד, כדי שיישמר יחס הגובה-רוחב בכל גודל.
 * הגרדיאנט מוגדר מטוקני המותג, לא מצבעים קשיחים.
 */
const Logo = ({ className }: LogoProps) => {
  // useId מחזיר מזהה עם נקודתיים — מנקים כדי ש-url(#id) יהיה תקין
  const gradientId = `logo-${useId().replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 40 40"
      role="img"
      aria-label="לוגו"
      className={cn("block", className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="hsl(var(--brand-cyan))" />
          <stop offset="55%" stopColor="hsl(var(--brand-violet))" />
          <stop offset="100%" stopColor="hsl(var(--brand-fuchsia))" />
        </linearGradient>
      </defs>

      <rect
        x="1.25"
        y="1.25"
        width="37.5"
        height="37.5"
        rx="12"
        fill={`url(#${gradientId})`}
        fillOpacity="0.12"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.6"
      />

      {/* מונוגרמה N */}
      <path
        d="M13 27.5V12.5L25.5 27.5V12.5"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* נקודת L */}
      <circle cx="28.6" cy="27" r="1.9" fill="hsl(var(--brand-fuchsia))" />
    </svg>
  );
};

export default Logo;
