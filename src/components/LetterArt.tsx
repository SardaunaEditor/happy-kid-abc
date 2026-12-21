import React from 'react';

interface LetterArtProps {
  letter: string;
  className?: string;
}

/**
 * Crisp storybook SVG illustrations for every letter A–Z (plus BUS for 'BUS' spell puzzle).
 */
export const LetterArt: React.FC<LetterArtProps> = ({ letter, className = 'w-20 h-20' }) => {
  const key = letter.toUpperCase();
  const s = '#1D2B44';

  const renderArtwork = () => {
    switch (key) {
      case 'A': // Apple
        return (
          <>
            <path d="M50 28 Q54 14 64 12" fill="none" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
            <ellipse cx="64" cy="22" rx="11" ry="6" transform="rotate(-24 64 22)" fill="#4ADE80" stroke={s} strokeWidth="3.5" />
            <path d="M50 32 C34 24 18 36 22 60 C26 82 40 88 50 82 C60 88 74 82 78 60 C82 36 66 24 50 32 Z" fill="#F43F5E" stroke={s} strokeWidth="4" strokeLinejoin="round" />
            <path d="M34 42 Q30 52 34 62" fill="none" stroke="#FFE4E6" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'B': // Ball
        return (
          <>
            <circle cx="50" cy="50" r="34" fill="#3B82F6" stroke={s} strokeWidth="4" />
            <path d="M22 34 Q50 56 78 34" fill="none" stroke="#FACC15" strokeWidth="8" strokeLinecap="round" />
            <path d="M22 66 Q50 44 78 66" fill="none" stroke="#FFFDF7" strokeWidth="6" strokeLinecap="round" />
            <circle cx="50" cy="50" r="34" fill="none" stroke={s} strokeWidth="4" />
          </>
        );
      case 'C': // Cat
        return (
          <>
            <polygon points="24,42 20,16 40,28" fill="#F59E0B" stroke={s} strokeWidth="4" strokeLinejoin="round" />
            <polygon points="76,42 80,16 60,28" fill="#F59E0B" stroke={s} strokeWidth="4" strokeLinejoin="round" />
            <ellipse cx="50" cy="56" rx="30" ry="26" fill="#FBBF24" stroke={s} strokeWidth="4" />
            <circle cx="38" cy="50" r="4.5" fill={s} />
            <circle cx="62" cy="50" r="4.5" fill={s} />
            <polygon points="46,59 54,59 50,64" fill="#F43F5E" />
            <path d="M40 67 Q50 74 60 67" fill="none" stroke={s} strokeWidth="3" strokeLinecap="round" />
            <path d="M18 58 H32 M18 66 H32 M68 58 H82 M68 66 H82" stroke={s} strokeWidth="2.8" strokeLinecap="round" />
          </>
        );
      case 'D': // Dog
        return (
          <>
            <ellipse cx="22" cy="54" rx="10" ry="20" transform="rotate(14 22 54)" fill="#92400E" stroke={s} strokeWidth="4" />
            <ellipse cx="78" cy="54" rx="10" ry="20" transform="rotate(-14 78 54)" fill="#92400E" stroke={s} strokeWidth="4" />
            <circle cx="50" cy="52" r="28" fill="#D97706" stroke={s} strokeWidth="4" />
            <ellipse cx="50" cy="64" rx="14" ry="11" fill="#FEF3C7" />
            <circle cx="40" cy="46" r="4.5" fill={s} />
            <circle cx="60" cy="46" r="4.5" fill={s} />
            <ellipse cx="50" cy="59" rx="6" ry="4.5" fill={s} />
            <path d="M45 68 Q50 74 55 68" fill="none" stroke={s} strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'E': // Elephant
        return (
          <>
            <ellipse cx="22" cy="48" rx="14" ry="20" fill="#A78BFA" stroke={s} strokeWidth="4" />
            <ellipse cx="78" cy="48" rx="14" ry="20" fill="#A78BFA" stroke={s} strokeWidth="4" />
            <circle cx="50" cy="48" r="24" fill="#8B5CF6" stroke={s} strokeWidth="4" />
            <path d="M44 56 Q44 82 60 80" fill="none" stroke="#8B5CF6" strokeWidth="14" strokeLinecap="round" />
            <path d="M44 56 Q44 82 60 80" fill="none" stroke={s} strokeWidth="4" strokeLinecap="round" />
            <circle cx="41" cy="44" r="4" fill={s} />
            <circle cx="59" cy="44" r="4" fill={s} />
          </>
        );
      case 'F': // Fish
        return (
          <>
            <polygon points="72,50 90,32 90,68" fill="#FB7185" stroke={s} strokeWidth="4" strokeLinejoin="round" />
            <ellipse cx="46" cy="50" rx="30" ry="20" fill="#06B6D4" stroke={s} strokeWidth="4" />
            <path d="M42 32 Q50 18 58 32" fill="#FACC15" stroke={s} strokeWidth="3.5" strokeLinejoin="round" />
            <circle cx="30" cy="45" r="5" fill="#FFFDF7" stroke={s} strokeWidth="2.5" />
            <circle cx="29" cy="45" r="2.2" fill={s} />
            <path d="M46 34 Q54 50 46 66" fill="none" stroke="#67E8F9" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'G': // Grapes
        return (
          <>
            <path d="M50 24 Q52 14 62 12" fill="none" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
            <ellipse cx="62" cy="20" rx="10" ry="5.5" transform="rotate(-18 62 20)" fill="#4ADE80" stroke={s} strokeWidth="3" />
            {[
              [38, 36], [50, 36], [62, 36],
              [32, 50], [44, 50], [56, 50], [68, 50],
              [38, 64], [50, 64], [62, 64],
              [44, 77], [56, 77],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="9" fill="#A855F7" stroke={s} strokeWidth="3.2" />
            ))}
          </>
        );
      case 'H': // House / Hat
        return (
          <>
            <rect x="24" y="46" width="52" height="36" rx="4" fill="#FEF3C7" stroke={s} strokeWidth="4" />
            <polygon points="14,50 50,18 86,50" fill="#EC4899" stroke={s} strokeWidth="4" strokeLinejoin="round" />
            <rect x="42" y="58" width="16" height="24" rx="3" fill="#3B82F6" stroke={s} strokeWidth="3.5" />
            <rect x="29" y="54" width="10" height="10" rx="2" fill="#BAE6FD" stroke={s} strokeWidth="2.8" />
            <rect x="61" y="54" width="10" height="10" rx="2" fill="#BAE6FD" stroke={s} strokeWidth="2.8" />
          </>
        );
      case 'I': // Ice Cream
        return (
          <>
            <polygon points="34,48 66,48 50,88" fill="#F59E0B" stroke={s} strokeWidth="4" strokeLinejoin="round" />
            <circle cx="40" cy="40" r="14" fill="#FB7185" stroke={s} strokeWidth="3.5" />
            <circle cx="60" cy="40" r="14" fill="#67E8F9" stroke={s} strokeWidth="3.5" />
            <circle cx="50" cy="27" r="14" fill="#FFFDF7" stroke={s} strokeWidth="3.5" />
            <circle cx="50" cy="14" r="5" fill="#F43F5E" stroke={s} strokeWidth="2.5" />
          </>
        );
      case 'J': // Jam Jar
        return (
          <>
            <rect x="28" y="30" width="44" height="52" rx="14" fill="#E11D48" stroke={s} strokeWidth="4" />
            <rect x="26" y="18" width="48" height="14" rx="6" fill="#FACC15" stroke={s} strokeWidth="4" />
            <rect x="34" y="48" width="32" height="20" rx="6" fill="#FFFDF7" stroke={s} strokeWidth="3" />
            <circle cx="50" cy="58" r="5" fill="#E11D48" />
          </>
        );
      case 'K': // Kite
        return (
          <>
            <path d="M50 76 Q44 84 56 90" fill="none" stroke={s} strokeWidth="3" strokeLinecap="round" />
            <polygon points="50,12 80,44 50,76 20,44" fill="#0EA5E9" stroke={s} strokeWidth="4" strokeLinejoin="round" />
            <polygon points="50,12 80,44 50,44" fill="#FACC15" stroke={s} strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="20,44 50,44 50,76" fill="#F43F5E" stroke={s} strokeWidth="3.2" strokeLinejoin="round" />
            <line x1="50" y1="12" x2="50" y2="76" stroke={s} strokeWidth="3" />
            <line x1="20" y1="44" x2="80" y2="44" stroke={s} strokeWidth="3" />
          </>
        );
      case 'L': // Lion
        return (
          <>
            <circle cx="50" cy="50" r="34" fill="#D97706" stroke={s} strokeWidth="4" />
            <circle cx="50" cy="50" r="22" fill="#FACC15" stroke={s} strokeWidth="3.5" />
            <circle cx="42" cy="46" r="4" fill={s} />
            <circle cx="58" cy="46" r="4" fill={s} />
            <polygon points="46,54 54,54 50,60" fill="#92400E" />
            <path d="M43 63 Q50 69 57 63" fill="none" stroke={s} strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'M': // Moon
        return (
          <>
            <path d="M62 18 A32 32 0 1 0 80 68 A25 25 0 1 1 62 18 Z" fill="#FDE047" stroke={s} strokeWidth="4" strokeLinejoin="round" />
            <polygon points="68,26 71,33 78,34 73,39 74,46 68,42 62,46 63,39 58,34 65,33" fill="#FFFDF7" stroke={s} strokeWidth="2.5" strokeLinejoin="round" />
          </>
        );
      case 'N': // Nest
        return (
          <>
            <ellipse cx="42" cy="46" rx="10" ry="13" fill="#BAE6FD" stroke={s} strokeWidth="3.5" />
            <ellipse cx="58" cy="46" rx="10" ry="13" fill="#FDE68A" stroke={s} strokeWidth="3.5" />
            <path d="M18 52 C18 76 82 76 82 52 Q50 60 18 52 Z" fill="#B45309" stroke={s} strokeWidth="4" strokeLinejoin="round" />
            <path d="M24 62 Q50 70 76 62" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'O': // Orange
        return (
          <>
            <ellipse cx="58" cy="22" rx="11" ry="6" transform="rotate(-22 58 22)" fill="#4ADE80" stroke={s} strokeWidth="3.5" />
            <circle cx="50" cy="54" r="30" fill="#F97316" stroke={s} strokeWidth="4" />
            <circle cx="38" cy="42" r="2.2" fill="#FFEDD5" />
            <circle cx="44" cy="36" r="2" fill="#FFEDD5" />
            <circle cx="34" cy="50" r="2" fill="#FFEDD5" />
          </>
        );
      case 'P': // Pear
        return (
          <>
            <path d="M50 22 Q54 12 62 12" fill="none" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M50 24 C36 24 38 42 28 56 C18 72 32 86 50 86 C68 86 82 72 72 56 C62 42 64 24 50 24 Z" fill="#84CC16" stroke={s} strokeWidth="4" strokeLinejoin="round" />
            <path d="M36 58 Q34 68 40 74" fill="none" stroke="#ECFCCB" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'Q': // Queen Crown
        return (
          <>
            <polygon points="16,74 20,30 38,52 50,20 62,52 80,30 84,74" fill="#FACC15" stroke={s} strokeWidth="4" strokeLinejoin="round" />
            <rect x="16" y="68" width="68" height="12" rx="5" fill="#9333EA" stroke={s} strokeWidth="3.5" />
            <circle cx="50" cy="20" r="5.5" fill="#F43F5E" stroke={s} strokeWidth="2.8" />
            <circle cx="20" cy="30" r="5" fill="#3B82F6" stroke={s} strokeWidth="2.8" />
            <circle cx="80" cy="30" r="5" fill="#3B82F6" stroke={s} strokeWidth="2.8" />
          </>
        );
      case 'R': // Rainbow
        return (
          <>
            <path d="M14 72 A36 36 0 0 1 86 72" fill="none" stroke="#F43F5E" strokeWidth="10" strokeLinecap="round" />
            <path d="M23 72 A27 27 0 0 1 77 72" fill="none" stroke="#FACC15" strokeWidth="10" strokeLinecap="round" />
            <path d="M32 72 A18 18 0 0 1 68 72" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" />
            <path d="M41 72 A9 9 0 0 1 59 72" fill="none" stroke="#3B82F6" strokeWidth="10" strokeLinecap="round" />
            <circle cx="18" cy="74" r="10" fill="#FFFDF7" stroke={s} strokeWidth="3" />
            <circle cx="82" cy="74" r="10" fill="#FFFDF7" stroke={s} strokeWidth="3" />
          </>
        );
      case 'S': // Sun
        return (
          <>
            {Array.from({ length: 8 }).map((_, i) => {
              const a = (i * Math.PI) / 4;
              return (
                <line
                  key={i}
                  x1={50 + Math.cos(a) * 28}
                  y1={50 + Math.sin(a) * 28}
                  x2={50 + Math.cos(a) * 40}
                  y2={50 + Math.sin(a) * 40}
                  stroke="#F59E0B"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              );
            })}
            <circle cx="50" cy="50" r="24" fill="#FACC15" stroke={s} strokeWidth="4" />
            <circle cx="42" cy="46" r="3.5" fill={s} />
            <circle cx="58" cy="46" r="3.5" fill={s} />
            <path d="M42 56 Q50 63 58 56" fill="none" stroke={s} strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'T': // Tree
        return (
          <>
            <rect x="42" y="54" width="16" height="32" rx="4" fill="#B45309" stroke={s} strokeWidth="4" />
            <circle cx="34" cy="44" r="18" fill="#22C55E" stroke={s} strokeWidth="4" />
            <circle cx="66" cy="44" r="18" fill="#22C55E" stroke={s} strokeWidth="4" />
            <circle cx="50" cy="30" r="20" fill="#4ADE80" stroke={s} strokeWidth="4" />
          </>
        );
      case 'U': // Umbrella
        return (
          <>
            <path d="M50 48 V76 A8 8 0 0 0 64 76" fill="none" stroke={s} strokeWidth="5" strokeLinecap="round" />
            <path d="M14 52 A36 34 0 0 1 86 52 Q74 44 62 52 Q50 44 38 52 Q26 44 14 52 Z" fill="#3B82F6" stroke={s} strokeWidth="4" strokeLinejoin="round" />
            <path d="M36 50 A14 32 0 0 1 64 50" fill="#60A5FA" opacity="0.55" />
          </>
        );
      case 'V': // Van / Bus
        return (
          <>
            <rect x="14" y="34" width="72" height="38" rx="10" fill="#FACC15" stroke={s} strokeWidth="4" />
            <rect x="22" y="42" width="18" height="14" rx="3" fill="#BAE6FD" stroke={s} strokeWidth="3" />
            <rect x="45" y="42" width="18" height="14" rx="3" fill="#BAE6FD" stroke={s} strokeWidth="3" />
            <rect x="68" y="42" width="12" height="14" rx="3" fill="#BAE6FD" stroke={s} strokeWidth="3" />
            <circle cx="30" cy="74" r="10" fill="#334155" stroke={s} strokeWidth="3.5" />
            <circle cx="70" cy="74" r="10" fill="#334155" stroke={s} strokeWidth="3.5" />
            <circle cx="30" cy="74" r="4" fill="#FFFDF7" />
            <circle cx="70" cy="74" r="4" fill="#FFFDF7" />
          </>
        );
      case 'W': // Whale
        return (
          <>
            <path d="M40 30 Q36 18 28 20 M44 30 Q48 16 56 20" fill="none" stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M16 56 C16 32 54 28 70 46 L86 38 L82 60 L66 60 C60 72 16 74 16 56 Z" fill="#0284C7" stroke={s} strokeWidth="4" strokeLinejoin="round" />
            <path d="M22 60 Q40 66 56 58" fill="#E0F2FE" />
            <circle cx="32" cy="50" r="4" fill={s} />
          </>
        );
      case 'X': // Xylophone
        return (
          <>
            <rect x="14" y="28" width="12" height="52" rx="4" fill="#F43F5E" stroke={s} strokeWidth="3.5" />
            <rect x="30" y="33" width="12" height="44" rx="4" fill="#FACC15" stroke={s} strokeWidth="3.5" />
            <rect x="46" y="38" width="12" height="36" rx="4" fill="#10B981" stroke={s} strokeWidth="3.5" />
            <rect x="62" y="42" width="12" height="29" rx="4" fill="#3B82F6" stroke={s} strokeWidth="3.5" />
            <rect x="78" y="46" width="10" height="22" rx="4" fill="#8B5CF6" stroke={s} strokeWidth="3.5" />
          </>
        );
      case 'Y': // Yo-yo
        return (
          <>
            <path d="M50 14 Q62 24 54 34" fill="none" stroke={s} strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="50" cy="56" r="26" fill="#FACC15" stroke={s} strokeWidth="4" />
            <circle cx="50" cy="56" r="14" fill="#F43F5E" stroke={s} strokeWidth="3.5" />
            <circle cx="50" cy="56" r="5" fill="#FFFDF7" />
          </>
        );
      case 'Z': // Zebra
      default:
        return (
          <>
            <ellipse cx="50" cy="52" rx="28" ry="26" fill="#FFFDF7" stroke={s} strokeWidth="4" />
            <path d="M36 28 L42 42 M50 26 L50 40 M64 28 L58 42" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="40" cy="50" r="4" fill={s} />
            <circle cx="60" cy="50" r="4" fill={s} />
            <ellipse cx="50" cy="64" rx="14" ry="9" fill="#CBD5E1" stroke={s} strokeWidth="3" />
            <circle cx="45" cy="63" r="2.5" fill={s} />
            <circle cx="55" cy="63" r="2.5" fill={s} />
          </>
        );
    }
  };

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {renderArtwork()}
    </svg>
  );
};
