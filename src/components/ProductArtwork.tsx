import type { ArtworkKind } from "@/data/products";

interface ProductArtworkProps {
  kind: ArtworkKind;
  accentHex?: string;
  className?: string;
}

export function ProductArtwork({
  kind,
  accentHex = "#4f46e5",
  className = "h-44 w-full",
}: ProductArtworkProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-100 via-zinc-50 to-slate-200/80 dark:from-zinc-900 dark:via-zinc-900/95 dark:to-slate-950 ${className}`}
    >
      {/* Dynamic soft studio radial glow tinted by selected color variant */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-32 w-32 rounded-full opacity-30 blur-2xl transition-colors duration-500 dark:opacity-35"
        style={{ backgroundColor: accentHex }}
      />

      <svg
        viewBox="0 0 220 160"
        fill="none"
        aria-hidden="true"
        className="relative z-10 h-[82%] w-[82%] drop-shadow-[0_14px_20px_rgba(0,0,0,0.2)] transition-transform duration-500 group-hover:scale-105"
      >
        {kind === "headphones" && (
          <g>
            <path
              d="M52 92V76C52 44 78 20 110 20C142 20 168 44 168 76V92"
              stroke={accentHex}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M58 76C58 49 81 28 110 28C139 28 162 49 162 76"
              stroke="#e2e8f0"
              strokeOpacity="0.45"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <rect x="38" y="78" width="26" height="52" rx="13" fill={accentHex} />
            <rect x="60" y="84" width="11" height="40" rx="5.5" fill="#0f172a" />
            <rect x="156" y="78" width="26" height="52" rx="13" fill={accentHex} />
            <rect x="149" y="84" width="11" height="40" rx="5.5" fill="#0f172a" />
            <circle cx="51" cy="104" r="5" fill="#ffffff" fillOpacity="0.3" />
            <circle cx="169" cy="104" r="5" fill="#ffffff" fillOpacity="0.3" />
          </g>
        )}

        {kind === "keyboard" && (
          <g>
            <rect x="20" y="42" width="180" height="82" rx="14" fill={accentHex} />
            <rect x="26" y="48" width="168" height="70" rx="10" fill="#0f172a" fillOpacity="0.88" />
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4, 5, 6, 7, 8].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={34 + col * 16.5}
                  y={55 + row * 14}
                  width={row === 3 && col === 3 ? 44 : 13}
                  height="10"
                  rx="2.5"
                  fill={
                    row === 0 && col === 0
                      ? "#f43f5e"
                      : row === 3 && col > 3 && col < 6
                        ? "transparent"
                        : col === 8
                          ? accentHex
                          : "#e2e8f0"
                  }
                  fillOpacity={row === 0 && col === 0 ? 0.95 : 0.85}
                />
              )),
            )}
            <circle cx="182" cy="59" r="5.5" fill="#38bdf8" />
          </g>
        )}

        {kind === "earbuds" && (
          <g>
            <rect x="64" y="46" width="92" height="76" rx="28" fill={accentHex} />
            <path d="M64 78H156" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="2.5" />
            <rect x="96" y="72" width="28" height="5" rx="2.5" fill="#ffffff" fillOpacity="0.45" />
            <circle cx="110" cy="94" r="3.5" fill="#34d399" />
            <circle cx="48" cy="96" r="14" fill="#0f172a" />
            <rect x="44" y="102" width="8" height="24" rx="4" fill={accentHex} />
            <circle cx="172" cy="96" r="14" fill="#0f172a" />
            <rect x="168" y="102" width="8" height="24" rx="4" fill={accentHex} />
          </g>
        )}

        {kind === "lightbar" && (
          <g>
            <polygon points="34,76 186,76 206,136 14,136" fill="#fde68a" fillOpacity="0.22" />
            <rect x="26" y="64" width="168" height="14" rx="7" fill={accentHex} />
            <rect x="36" y="74" width="148" height="4" rx="2" fill="#fef08a" />
            <rect x="92" y="46" width="36" height="20" rx="6" fill="#0f172a" />
            <circle cx="164" cy="118" r="16" fill="#0f172a" stroke={accentHex} strokeWidth="3" />
            <circle cx="164" cy="118" r="5" fill="#38bdf8" />
          </g>
        )}

        {kind === "watch" && (
          <g>
            <rect x="92" y="14" width="36" height="132" rx="14" fill={accentHex} />
            <rect x="74" y="42" width="72" height="76" rx="22" fill="#0f172a" stroke="#94a3b8" strokeWidth="4" />
            <circle cx="110" cy="80" r="22" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="105 40" />
            <circle cx="110" cy="80" r="14" stroke="#34d399" strokeWidth="3" strokeDasharray="65 30" />
            <path d="M110 72V80L116 84" stroke="#f8fafc" strokeWidth="2.8" strokeLinecap="round" />
            <rect x="148" y="66" width="6" height="18" rx="3" fill="#94a3b8" />
          </g>
        )}

        {kind === "charger" && (
          <g>
            <rect x="52" y="38" width="116" height="86" rx="16" fill={accentHex} />
            <rect x="64" y="50" width="54" height="32" rx="8" fill="#09090b" />
            <text x="72" y="71" fill="#34d399" fontSize="14" fontFamily="monospace" fontWeight="bold">
              140W
            </text>
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                x={132}
                y={52 + i * 20}
                width="22"
                height="9"
                rx="4.5"
                fill="#09090b"
                stroke="#38bdf8"
                strokeWidth="1.5"
              />
            ))}
            <rect x="64" y="96" width="54" height="12" rx="4" fill="#09090b" fillOpacity="0.6" />
          </g>
        )}

        {kind === "mouse" && (
          <g>
            <rect x="74" y="24" width="72" height="112" rx="36" fill={accentHex} />
            <path d="M74 68H146" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="2" />
            <path d="M110 24V68" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="2" />
            <rect x="105" y="38" width="10" height="22" rx="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
            <circle cx="110" cy="84" r="3" fill="#34d399" />
          </g>
        )}

        {kind === "webcam" && (
          <g>
            <rect x="46" y="42" width="128" height="62" rx="18" fill={accentHex} />
            <circle cx="110" cy="73" r="22" fill="#09090b" stroke="#94a3b8" strokeWidth="3" />
            <circle cx="110" cy="73" r="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="105" cy="68" r="3.5" fill="#ffffff" fillOpacity="0.7" />
            <circle cx="152" cy="58" r="3.5" fill="#34d399" />
            <path d="M84 104L72 126H148L136 104" fill="#1e293b" />
          </g>
        )}

        {kind === "stand" && (
          <g>
            <path
              d="M46 118L174 118L158 106H72L138 42H164L84 106"
              fill={accentHex}
              stroke="#e2e8f0"
              strokeOpacity="0.4"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <rect x="64" y="40" width="108" height="8" rx="4" transform="rotate(-24 64 40)" fill="#0f172a" />
          </g>
        )}

        {kind === "hub" && (
          <g>
            <rect x="26" y="54" width="168" height="54" rx="14" fill={accentHex} />
            <rect x="34" y="64" width="152" height="34" rx="8" fill="#09090b" fillOpacity="0.82" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={46 + i * 24} y={76} width="16" height="9" rx="4" fill="#38bdf8" fillOpacity="0.85" />
            ))}
            <rect x="148" y="73" width="24" height="15" rx="3" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
            <circle cx="180" cy="60" r="2.5" fill="#34d399" />
          </g>
        )}

        {kind === "deskmat" && (
          <g>
            <rect x="22" y="42" width="176" height="84" rx="12" fill={accentHex} />
            <rect
              x="29"
              y="49"
              width="162"
              height="70"
              rx="8"
              stroke="#ffffff"
              strokeOpacity="0.28"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <rect x="44" y="64" width="84" height="36" rx="6" fill="#0f172a" fillOpacity="0.55" />
            <rect x="144" y="70" width="24" height="32" rx="12" fill="#0f172a" fillOpacity="0.55" />
          </g>
        )}

        {kind === "speaker" && (
          <g>
            <rect x="58" y="24" width="104" height="114" rx="22" fill={accentHex} />
            <circle cx="110" cy="60" r="15" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.5" />
            <circle cx="110" cy="60" r="5" fill="#38bdf8" />
            <circle cx="110" cy="104" r="24" fill="#0f172a" stroke="#94a3b8" strokeWidth="3" />
            <circle cx="110" cy="104" r="10" fill={accentHex} />
          </g>
        )}
      </svg>
    </div>
  );
}
