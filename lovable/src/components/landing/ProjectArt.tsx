import { useId } from "react";

type ProjectArtProps = {
  /** שם משתנה CSS, למשל "--brand-violet" */
  from: string;
  to: string;
  variant: number;
};

/**
 * יצירת placeholder לתא בפורטפוליו — עד שמחליפים בתמונה אמיתית.
 * preserveAspectRatio="slice" מבטיח שהאמנות ממלאת את התא בלי להימתח.
 */
const ProjectArt = ({ from, to, variant }: ProjectArtProps) => {
  // useId מחזיר מזהה עם נקודתיים — מנקים כדי ש-url(#id) יהיה תקין
  const id = useId().replace(/:/g, "");
  const gradientId = `art-${id}-g`;
  const softId = `art-${id}-s`;

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={`hsl(var(${from}))`} stopOpacity="0.55" />
          <stop offset="100%" stopColor={`hsl(var(${to}))`} stopOpacity="0.28" />
        </linearGradient>
        <radialGradient id={softId} cx="0.3" cy="0.2" r="0.9">
          <stop offset="0%" stopColor={`hsl(var(${to}))`} stopOpacity="0.5" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="300" fill={`url(#${gradientId})`} />
      <rect width="400" height="300" fill={`url(#${softId})`} />

      <g
        fill="none"
        stroke="hsl(var(--foreground))"
        strokeOpacity="0.22"
        strokeWidth="1.4"
      >
        {variant === 0 && (
          <>
            <circle cx="200" cy="150" r="52" strokeOpacity="0.45" />
            <circle cx="200" cy="150" r="86" />
            <circle cx="200" cy="150" r="120" strokeOpacity="0.14" />
            <path d="M200 30v240M80 150h240" strokeOpacity="0.1" />
          </>
        )}

        {variant === 1 &&
          Array.from({ length: 14 }).map((_, i) => (
            <path key={i} d={`M${-140 + i * 40} 320L${60 + i * 40} -20`} strokeOpacity={0.1 + (i % 4) * 0.06} />
          ))}

        {variant === 2 &&
          Array.from({ length: 7 }).map((_, i) => (
            <path
              key={i}
              d={`M40 ${268 - i * 34}Q200 ${168 - i * 34} 360 ${268 - i * 34}`}
              strokeOpacity={0.34 - i * 0.035}
              strokeWidth={1.8}
            />
          ))}

        {variant === 3 && (
          <g fill="hsl(var(--foreground))" stroke="none" fillOpacity="0.2">
            {Array.from({ length: 8 }).map((_, row) =>
              Array.from({ length: 11 }).map((__, col) => (
                <circle
                  key={`${row}-${col}`}
                  cx={30 + col * 34}
                  cy={26 + row * 34}
                  r={1.6 + ((row + col) % 4) * 1.5}
                  fillOpacity={0.08 + ((row * col) % 5) * 0.05}
                />
              )),
            )}
          </g>
        )}

        {variant === 4 &&
          Array.from({ length: 9 }).map((_, i) => (
            <path
              key={i}
              d={`M-10 ${40 + i * 30}C80 ${0 + i * 30} 150 ${100 + i * 30} 230 ${50 + i * 30}S380 ${20 + i * 30} 410 ${70 + i * 30}`}
              strokeOpacity={0.26 - i * 0.02}
            />
          ))}

        {variant === 5 && (
          <>
            {Array.from({ length: 6 }).map((_, i) => (
              <rect
                key={i}
                x={200 - 26 - i * 22}
                y={150 - 26 - i * 22}
                width={52 + i * 44}
                height={52 + i * 44}
                rx={8 + i * 4}
                strokeOpacity={0.3 - i * 0.04}
                transform={`rotate(${i * 7} 200 150)`}
              />
            ))}
          </>
        )}
      </g>
    </svg>
  );
};

export default ProjectArt;
