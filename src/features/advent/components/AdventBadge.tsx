import React, { useId } from "react";

interface AdventBadgeProps {
  /** Année inscrite sur la bannière. */
  year: number;
  /** Largeur en px (la hauteur suit). */
  size?: number;
  className?: string;
}

/**
 * Badge « Maître de l'Avent » : 24/24 au calendrier de l'avent. Bouclier,
 * épées croisées et bonnet de Noël.
 */
const AdventBadge: React.FC<AdventBadgeProps> = ({
  year,
  size = 32,
  className,
}) => {
  // Identifiants uniques : plusieurs badges peuvent cohabiter sur une page
  // (les « : » de useId cassent url(#...)).
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const fill = `advent-shield-${uid}`;
  const sword = `advent-sword-${uid}`;
  const shield =
    "M80 24 L120 36 V80 C120 112 102 134 80 148 C58 134 40 112 40 80 V36 Z";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 -14 160 184"
      width={size}
      height={(size * 184) / 160}
      className={className}
      role="img"
      aria-label={`Badge Maître de l'Avent ${year}`}
    >
      <title>{`Maître de l'Avent ${year}`}</title>
      <defs>
        <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c62a34" />
          <stop offset="1" stopColor="#7a1018" />
        </linearGradient>
        <g id={sword}>
          <path
            d="M-4 30 L-4 -62 L0 -72 L4 -62 L4 30 Z"
            fill="#d6dde3"
            stroke="#6b7680"
            strokeWidth="1.5"
          />
          <line x1="0" y1="-60" x2="0" y2="28" stroke="#9aa5ae" strokeWidth="1" />
          <rect
            x="-15"
            y="30"
            width="30"
            height="6"
            rx="2"
            fill="#d4a83a"
            stroke="#8a6a1c"
            strokeWidth="1"
          />
          <rect x="-3" y="36" width="6" height="18" fill="#5a3a22" />
          <circle cy="58" r="5" fill="#d4a83a" stroke="#8a6a1c" strokeWidth="1" />
        </g>
      </defs>

      {/* Épées croisées derrière le bouclier */}
      <use href={`#${sword}`} transform="translate(80 95) rotate(-40)" />
      <use href={`#${sword}`} transform="translate(80 95) rotate(40)" />

      {/* Bouclier */}
      <path
        d={shield}
        fill={`url(#${fill})`}
        stroke="#d4a83a"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d={shield}
        transform="translate(80 86) scale(0.86) translate(-80 -86)"
        fill="none"
        stroke="#f3d27a"
        strokeWidth="1.5"
        opacity="0.7"
      />

      {/* Neige */}
      <g fill="#fff" opacity="0.85">
        <circle cx="52" cy="52" r="1.6" />
        <circle cx="108" cy="58" r="1.4" />
        <circle cx="56" cy="104" r="1.4" />
        <circle cx="105" cy="98" r="1.6" />
        <circle cx="100" cy="44" r="1.2" />
        <circle cx="62" cy="76" r="1.1" />
      </g>

      {/* Sapin */}
      <rect x="76" y="106" width="8" height="10" fill="#6b4226" />
      <g
        fill="#2e8b47"
        stroke="#1d5e30"
        strokeWidth="1.5"
        strokeLinejoin="round"
      >
        <path d="M80 74 L106 108 H54 Z" />
        <path d="M80 60 L100 90 H60 Z" />
        <path d="M80 48 L94 72 H66 Z" />
      </g>
      <circle cx="74" cy="68" r="2.2" fill="#f3d27a" />
      <circle cx="88" cy="82" r="2.4" fill="#fff" />
      <circle cx="70" cy="96" r="2.4" fill="#f3d27a" />
      <circle cx="93" cy="100" r="2.2" fill="#fff" />
      <circle cx="80" cy="88" r="2" fill="#c62a34" stroke="#fff" strokeWidth="0.6" />
      <polygon
        points="80,38 81.76,42.57 86.66,42.84 82.85,45.93 84.11,50.66 80,48 75.89,50.66 77.15,45.93 73.34,42.84 78.24,42.57"
        fill="#f7d44c"
        stroke="#a87f22"
        strokeWidth="0.8"
      />

      {/* Bannière */}
      <path d="M46 118 L30 120 L36 126 L30 134 L46 132 Z" fill="#a87f22" />
      <path d="M114 118 L130 120 L124 126 L130 134 L114 132 Z" fill="#a87f22" />
      <path
        d="M42 116 H118 L116 134 H44 Z"
        fill="#e0b84a"
        stroke="#8a6a1c"
        strokeWidth="1"
      />
      <text
        x="80"
        y="129.5"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="12"
        fontWeight="bold"
        letterSpacing="1.5"
        fill="#5a1010"
      >
        {year}
      </text>

      {/* Bonnet de Noël posé sur le coin du bouclier */}
      <g transform="translate(58 23) rotate(-17)">
        <path
          d="M-17 1 Q-6 -30 22 -26 Q10 -18 15 1 Z"
          fill="#d42a2a"
          stroke="#8e1414"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <rect
          x="-20"
          y="0"
          width="40"
          height="9"
          rx="4.5"
          fill="#fff"
          stroke="#d9d9d9"
          strokeWidth="1"
        />
        <circle cx="23" cy="-25" r="5" fill="#fff" stroke="#d9d9d9" strokeWidth="1" />
      </g>
    </svg>
  );
};

export default AdventBadge;
