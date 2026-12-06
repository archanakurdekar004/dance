import React from "react";

interface IllustrationProps {
  className?: string;
}

/**
 * Oversized fine-line Padma (Lotus) outline — recurring brand signature.
 */
export function LotusOutline({ className = "" }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Central Petal */}
      <path
        d="M160 28C142 74 134 118 160 176C186 118 178 74 160 28Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner Left & Right Petals */}
      <path
        d="M154 174C116 140 100 94 112 52C136 74 150 116 154 174Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M166 174C204 140 220 94 208 52C184 74 170 116 166 174Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Outer Left & Right Petals */}
      <path
        d="M148 180C94 166 58 130 56 84C92 96 126 128 148 180Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M172 180C226 166 262 130 264 84C228 96 194 128 172 180Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Lower Spreading Petals */}
      <path
        d="M142 186C84 192 40 172 24 134C64 132 108 152 142 186Z"
        stroke="#FFAA64"
        strokeOpacity="0.85"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M178 186C236 192 280 172 296 134C256 132 212 152 178 186Z"
        stroke="#FFAA64"
        strokeOpacity="0.85"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle Stem & Ripples */}
      <path
        d="M160 184V238"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M108 214C138 224 182 224 212 214"
        stroke="#FF5E8E"
        strokeOpacity="0.55"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M84 230C128 242 192 242 236 230"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Minimal Lotus Bud marker for timelines and quiet accents.
 */
export function LotusBudMark({ className = "" }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 3C9.6 7.4 9.2 11.4 12 16.5C14.8 11.4 14.4 7.4 12 3Z"
        fill="#FF5E8E"
        fillOpacity="0.22"
        stroke="#B52754"
        strokeWidth="1.25"
      />
      <path
        d="M11.5 16.5C8 14.5 6.4 11 6.8 7.5C9 9 10.6 12.2 11.5 16.5Z"
        stroke="#B52754"
        strokeWidth="1.15"
      />
      <path
        d="M12.5 16.5C16 14.5 17.6 11 17.2 7.5C15 9 13.4 12.2 12.5 16.5Z"
        stroke="#B52754"
        strokeWidth="1.15"
      />
      <path d="M9 19.5H15" stroke="#FFAA64" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * South Indian Temple Gopuram & Mandapa architectural fine-line drawing.
 */
export function TempleGopuram({ className = "" }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 360 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Kalashas at crest */}
      <circle cx="152" cy="30" r="3" stroke="#FFAA64" strokeWidth="1.2" />
      <circle cx="180" cy="24" r="3.5" stroke="#FF5E8E" strokeWidth="1.25" />
      <circle cx="208" cy="30" r="3" stroke="#FFAA64" strokeWidth="1.2" />
      {/* Sala roof */}
      <path
        d="M134 52C142 36 218 36 226 52H134Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Tier 1 */}
      <rect x="122" y="52" width="116" height="32" stroke="currentColor" strokeWidth="1.1" />
      <path d="M144 52V84M168 52V84M192 52V84M216 52V84" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.9" />
      {/* Tier 2 */}
      <rect x="108" y="84" width="144" height="38" stroke="currentColor" strokeWidth="1.1" />
      <path d="M132 84V122M156 84V122M180 84V122M204 84V122M228 84V122" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.9" />
      {/* Tier 3 */}
      <rect x="92" y="122" width="176" height="44" stroke="currentColor" strokeWidth="1.1" />
      <path d="M118 122V166M148 122V166M180 122V166M212 122V166M242 122V166" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.9" />
      {/* Tier 4 */}
      <rect x="74" y="166" width="212" height="50" stroke="currentColor" strokeWidth="1.15" />
      <path d="M104 166V216M140 166V216M220 166V216M256 166V216" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.9" />
      {/* Central arched window motifs */}
      <path d="M170 216V184C170 176 190 176 190 184V216" stroke="#FF5E8E" strokeOpacity="0.6" strokeWidth="1.1" />
      {/* Adhishthana base & pillars */}
      <rect x="54" y="216" width="252" height="16" stroke="currentColor" strokeWidth="1.15" />
      {/* Gateway pillars */}
      <rect x="70" y="232" width="22" height="156" stroke="currentColor" strokeWidth="1.15" />
      <rect x="108" y="232" width="18" height="156" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
      <rect x="234" y="232" width="18" height="156" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
      <rect x="268" y="232" width="22" height="156" stroke="currentColor" strokeWidth="1.15" />
      {/* Central Sanctum Archway */}
      <path
        d="M146 388V282C146 254 214 254 214 282V388"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M156 388V288C156 268 204 268 204 288V388"
        stroke="#FFAA64"
        strokeOpacity="0.7"
        strokeWidth="1"
      />
      {/* Plinth steps */}
      <path d="M36 388H324M24 404H336M14 420H346" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.1" />
    </svg>
  );
}

/**
 * Geometric Bharatanatyam Dancer Illustrations referencing authentic postures:
 * - araimandi (half-seated symmetric diamond posture)
 * - natyarambha (extended horizontal arms with Natyarambha mudra)
 * - nritta (rhythmic sculptural pose)
 * - nritya (expressive diagonal line)
 * - natya (narrative stance)
 * - abhinaya (graceful head tilt & gesture)
 * - tala (rhythmic cycle & cymbals geometry)
 */
export function GeometricDancer({
  variant = "natyarambha",
  className = "",
}: {
  variant?:
    | "araimandi"
    | "natyarambha"
    | "nritta"
    | "nritya"
    | "natya"
    | "abhinaya"
    | "tala";
  className?: string;
}) {
  if (variant === "araimandi") {
    return (
      <svg viewBox="0 0 200 240" fill="none" className={className} aria-hidden="true">
        {/* Sacred geometric frame */}
        <circle cx="100" cy="120" r="88" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 4" />
        {/* Head & bun */}
        <circle cx="100" cy="48" r="10" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="100" cy="35" r="4" stroke="#FF5E8E" strokeWidth="1.2" />
        {/* Torso & waist triangle */}
        <path d="M84 72L116 72L100 120Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        {/* Extended Natyarambha arms */}
        <path d="M84 74L42 74L32 62" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M116 74L158 74L168 62" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="30" cy="60" r="3" stroke="#FF5E8E" strokeWidth="1.1" />
        <circle cx="170" cy="60" r="3" stroke="#FF5E8E" strokeWidth="1.1" />
        {/* Araimandi pleated skirt & diamond knees */}
        <path
          d="M100 120L64 156L84 196M100 120L136 156L116 196"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M82 120L68 166H132L118 120" stroke="#FFAA64" strokeWidth="1.15" strokeLinejoin="round" />
        {/* Turned-out feet */}
        <path d="M72 198H90M110 198H128" stroke="#FF5E8E" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === "nritta") {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <circle cx="60" cy="60" r="50" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
        <circle cx="60" cy="24" r="6" stroke="currentColor" strokeWidth="1.25" />
        <path d="M48 38H72L60 66Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
        <path d="M48 38L24 38L20 26M72 38L96 38L100 26" stroke="#FF5E8E" strokeWidth="1.25" strokeLinecap="round" />
        <path d="M60 66L40 84L52 102M60 66L80 84L68 102" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (variant === "nritya") {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <path d="M20 96L60 16L100 96Z" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" />
        <circle cx="64" cy="26" r="6" stroke="currentColor" strokeWidth="1.25" />
        <path d="M54 38C56 50 54 60 60 68C68 58 70 46 68 38Z" stroke="currentColor" strokeWidth="1.25" />
        <path d="M54 40L32 52L24 44M68 40L88 26L94 18" stroke="#FF5E8E" strokeWidth="1.25" strokeLinecap="round" />
        <path d="M60 68L48 98M60 68L82 82L74 98" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (variant === "natya") {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <rect x="22" y="16" width="76" height="88" rx="38" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
        <circle cx="58" cy="30" r="6" stroke="currentColor" strokeWidth="1.25" />
        <path d="M48 42L68 42L58 68Z" stroke="currentColor" strokeWidth="1.25" />
        <path d="M48 44L34 62L46 70M68 44L88 46L96 36" stroke="#FFAA64" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M58 68L44 96M58 68L72 96" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === "abhinaya") {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        <circle cx="60" cy="60" r="46" stroke="#FF5E8E" strokeOpacity="0.22" strokeWidth="1" />
        {/* Expressive eyes & Anjali/Alapadma mudra curve */}
        <circle cx="60" cy="38" r="12" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="60" cy="23" r="3" fill="#FF5E8E" fillOpacity="0.45" />
        <path d="M52 38C55 35 58 35 59 38M61 38C62 35 65 35 68 38" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        <path d="M38 78C44 58 76 58 82 78" stroke="currentColor" strokeWidth="1.2" />
        <path d="M74 68C84 56 90 44 84 32C78 40 72 52 74 68Z" stroke="#FF5E8E" strokeWidth="1.2" />
        <path d="M46 68C36 56 30 44 36 32C42 40 48 52 46 68Z" stroke="#FFAA64" strokeWidth="1.2" />
      </svg>
    );
  }

  if (variant === "tala") {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
        {/* Rhythmic concentric Avartana beats */}
        <circle cx="60" cy="60" r="46" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
        <circle cx="60" cy="60" r="32" stroke="#FF5E8E" strokeOpacity="0.55" strokeWidth="1.1" strokeDasharray="6 4" />
        <circle cx="60" cy="60" r="16" stroke="#FFAA64" strokeWidth="1.25" />
        <circle cx="60" cy="14" r="3.5" fill="#FF5E8E" />
        <circle cx="106" cy="60" r="3" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="60" cy="106" r="3" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="14" cy="60" r="3" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }

  // Default: Natyarambha editorial pose
  return (
    <svg viewBox="0 0 240 280" fill="none" className={className} aria-hidden="true">
      {/* Subtle temple arch frame */}
      <path
        d="M40 256V116C40 52 200 52 200 116V256"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="1.1"
      />
      {/* Head & Kondai bun */}
      <circle cx="120" cy="68" r="11" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="120" cy="54" r="4.5" stroke="#FF5E8E" strokeWidth="1.2" />
      {/* Raised & extended classical arms */}
      <path
        d="M104 94C76 92 52 84 40 66"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M136 94C164 92 188 84 200 66"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Mudra fingertips */}
      <circle cx="36" cy="62" r="3.5" stroke="#FF5E8E" strokeWidth="1.2" />
      <circle cx="204" cy="62" r="3.5" stroke="#FF5E8E" strokeWidth="1.2" />
      {/* Torso */}
      <path
        d="M104 94H136L120 144Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Pleated fan skirt */}
      <path
        d="M108 144L84 206H156L132 144"
        stroke="#FFAA64"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M120 144V206M114 144L100 206M126 144L140 206"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="0.9"
      />
      {/* Araimandi legs & Salangai */}
      <path
        d="M106 206L96 232H112M134 206L144 232H128"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="99" cy="224" r="2.2" fill="#FF5E8E" />
      <circle cx="141" cy="224" r="2.2" fill="#FF5E8E" />
    </svg>
  );
}

/**
 * Subtle Rangoli / Kolam geometric corner flourish.
 */
export function RangoliFlourish({ className = "" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
      <circle cx="80" cy="80" r="64" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
      <rect
        x="35"
        y="35"
        width="90"
        height="90"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      <rect
        x="35"
        y="35"
        width="90"
        height="90"
        transform="rotate(45 80 80)"
        stroke="#FF5E8E"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <circle cx="80" cy="80" r="14" stroke="#FFAA64" strokeOpacity="0.6" strokeWidth="1" />
      <circle cx="80" cy="80" r="3" fill="#FF5E8E" fillOpacity="0.5" />
    </svg>
  );
}
