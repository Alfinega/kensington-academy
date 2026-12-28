import type { Art, Photo } from '@/lib/content'

/* Every drawing here is original and flat: no gradients, no ids, so any of them can repeat on a page. */
const O = '#f2640c', OD = '#c94a04', N = '#141d44', ND = '#0c1330', SKY = '#a9dbf1', W = '#fff', EARTH = '#b4502c', G = '#4f9a4a', GD = '#3a7d3c'

/** A training shirt pegged to the crossbar. `n` is the age it fits. */
export function Shirt({ n, away }: { n: number; away?: boolean }) {
  const base = away ? N : O, shade = away ? ND : OD, trim = away ? O : N
  return (
    <svg viewBox="0 0 200 214" aria-hidden="true" focusable="false">
      <path d="M62 16 22 34 2 84l36 15 9-16v118q53 12 106 0V83l9 16 36-15-20-50-40-18q-38 26-76 0Z" fill={base} />
      <path d="m138 16 40 18 20 50-36 15-9-16v118q-20 5-38 6 16-60 12-110-3-45 11-81Z" fill={shade} />
      <path d="M2 84l36 15 4-8L6 75Zm196 0-36 15-4-8 36-16Z" fill={trim} />
      <path d="M8 69l37 15 3-6-37-15Zm184 0-37 15-3-6 37-15Z" fill={trim} />
      <path d="M62 16q38 26 76 0l6 3q-44 34-88 0Z" fill={trim} />
      <path d="M47 190q53 12 106 0v5q-53 12-106 0Z" fill={trim} />
      <text x="100" y="152" textAnchor="middle" fontSize="104" fontWeight="800" className="num" fill={W}>{n}</text>
      <path d="M50 2h9v26h-9zM141 2h9v26h-9z" fill="#e9c98f" />
      <path d="M56 2h3v26h-3zM147 2h3v26h-3z" fill="#c79f5b" />
    </svg>
  )
}

export function Ball({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="48" fill={W} />
      <path d="M50 2a48 48 0 0 1 0 96q-22 0-36-17 50 8 58-36 4-24-22-43Z" fill="#d7dfea" />
      <path d="m50 33 17 12-6 20H39l-6-20Zm0-31 14 5-14 10L36 7ZM3 41l5-15 13 8-2 16-15 4Zm94 0-5-15-13 8 2 16 15 4ZM22 88 12 78l9-12 14 6 1 17Zm56 0 10-10-9-12-14 6-1 17Z" fill={N} />
      <path d="M50 17v16M21 50l12-5M79 50l-12-5M35 72l4-7M65 72l-4-7" stroke={N} strokeWidth="2.5" />
    </svg>
  )
}

/** Kampala's hills behind the pitch. */
export function Hills() {
  const homes: [number, number, number][] = [[150, 128, 1], [236, 112, 0.8], [330, 132, 1.1], [470, 108, 0.7], [560, 92, 0.8], [655, 100, 0.9], [905, 118, 1], [1010, 96, 0.8], [1120, 88, 0.9], [1235, 112, 1.1], [1330, 134, 0.9]]
  return (
    <svg viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <path d="M0 120q180-90 380-40t360-30 330 10 370-20v220H0Z" fill="#8cc9c4" />
      <path d="M0 160q160-80 330-36t330-50q190-50 360 20t420-14v180H0Z" fill="#6bb183" />
      {homes.map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0 14h40v24H0z" fill="#fbf3e4" /><path d="M24 14h16v24H24z" fill="#e2d2b6" />
          <path d="M-5 16 20-2l25 18Z" fill={EARTH} /><path d="M20-2l25 18H24Z" fill="#93401f" />
          <path d="M8 22h8v9H8z" fill="#58738f" />
        </g>
      ))}
      <path d="M0 196q200-54 430-20t470-22 540 22v84H0Z" fill={G} />
      <path d="M0 226q360-30 720-12t720-4v50H0Z" fill={GD} />
    </svg>
  )
}

const scenes: Record<Art, React.ReactNode> = {
  bus: (<>
    <path fill={SKY} d="M0 0h400v300H0z" /><circle cx="322" cy="62" r="30" fill="#ffd36b" />
    <path d="M0 170q90-70 190-30t210-34v194H0Z" fill="#6bb183" /><path d="M0 206q120-34 230-12t170-14v120H0Z" fill={G} />
    <path d="M0 236h400v64H0z" fill={EARTH} /><path d="M0 270h400v30H0z" fill="#93401f" />
    <path d="M70 252h270v10H70z" fill="#7a3216" />
    <rect x="58" y="122" width="284" height="122" rx="16" fill={O} /><path d="M58 206h284v22q0 16-16 16H74q-16 0-16-16Z" fill={OD} />
    <path d="M58 188h284v7H58zm0 12h284v7H58z" fill={N} />
    <path d="M76 138h48v36H76zm56 0h48v36h-48zm56 0h48v36h-48zm56 0h36v36h-36zm44 0h34q12 0 14 12l4 24h-52z" fill="#dff2fb" />
    <path d="m100 138 24 0-24 36H76l0 0Zm56 0h12l-24 36h-12Zm56 0h12l-24 36h-12Z" fill={W} />
    <circle cx="116" cy="246" r="25" fill={ND} /><circle cx="116" cy="246" r="11" fill="#c9d3e2" />
    <circle cx="280" cy="246" r="25" fill={ND} /><circle cx="280" cy="246" r="11" fill="#c9d3e2" />
    <path d="M330 214h12v12h-12z" fill="#ffe7a3" />
    <path d="M92 104h210v18H92z" fill={EARTH} /><path d="M104 88h52v18h-52zm62 6h40v12h-40zm52-10h64v22h-64z" fill={N} /><path d="M218 98h64v8h-64z" fill={ND} />
  </>),
  boots: (<>
    <path fill={O} d="M0 0h400v300H0z" /><path d="M0 214h400v86H0z" fill={G} /><path d="M0 258h400v42H0z" fill={GD} />
    <path d="M0 232h400v9H0z" fill={W} />
    <g transform="translate(52 96)"><path d="M10 150h190v10H10z" fill="#2f6a31" /><path d="M12 0q30 12 62 0l10 52q16 24 62 34 50 10 48 50H6Q0 60 12 0Z" fill={N} /><path d="M6 104q100 18 188 12 1 10 0 20H6Z" fill={ND} /><path d="M12 0q30 12 62 0l3 14q-34 12-67 0Z" fill={W} /><path d="m84 52 22 14-12 14-18-14Zm30 20 22 10-10 14-20-10Z" fill={W} /><path d="M18 136h18v14H22Zm50 0h18l-3 14H71Zm64 0h18l-3 14h-12Zm34 0h18l-4 14h-10Z" fill="#c9d3e2" /></g>
    <g transform="translate(196 74)"><path d="M10 172h180v10H10z" fill="#2f6a31" /><path d="M12 0q30 12 62 0l10 62q16 28 62 38 44 12 44 58H6Q0 70 12 0Z" fill={W} /><path d="M6 124q96 20 184 12 0 12 0 22H6Z" fill="#d7dfea" /><path d="M12 0q30 12 62 0l3 14q-34 12-67 0Z" fill={N} /><path d="m84 62 22 16-12 14-18-14Zm30 22 22 12-10 14-20-12Z" fill={O} /><path d="M18 158h18v14H22Zm50 0h18l-3 14H71Zm64 0h18l-3 14h-12Zm34 0h16l-4 14h-8Z" fill="#9aa8bd" /></g>
  </>),
  pitch: (<>
    <path fill={G} d="M0 0h400v300H0z" />
    {[0, 2, 4, 6].map((i) => <path key={i} d={`M${i * 57.2} 0h57.2v300h-57.2z`} fill="#5aa653" />)}
    <g fill="none" stroke={W} strokeWidth="5"><path d="M30 30h340v240H30zM200 30v240M30 88h62v124H30M370 88h-62v124h62M30 122h24v56H30M370 122h-24v56h24" /><circle cx="200" cy="150" r="42" /><path d="M92 128q18 22 0 44M308 128q-18 22 0 44M30 42q12 0 12-12M358 30q0 12 12 12M42 270q0-12-12-12M370 258q-12 0-12 12" /></g>
    <circle cx="200" cy="150" r="6" fill={W} />
    {[[70, 150], [122, 84], [122, 216], [164, 122], [170, 190]].map(([x, y]) => <g key={`${x}${y}`}><ellipse cx={x + 6} cy={y + 8} rx="13" ry="9" fill={GD} /><circle cx={x} cy={y} r="12" fill={O} /><circle cx={x} cy={y} r="5" fill={N} /></g>)}
    {[[330, 150], [276, 92], [282, 214], [236, 118], [240, 186]].map(([x, y]) => <g key={`${x}${y}`}><ellipse cx={x + 6} cy={y + 8} rx="13" ry="9" fill={GD} /><circle cx={x} cy={y} r="12" fill={N} /><circle cx={x} cy={y} r="5" fill={O} /></g>)}
  </>),
  whistle: (<>
    <path fill={N} d="M0 0h400v300H0z" /><path d="M0 0h230L70 300H0Z" fill="#1c2857" />
    <path d="M206-6q-90 60-60 120 22 46 90 34" fill="none" stroke={O} strokeWidth="13" /><path d="M206-6q64 52 62 124" fill="none" stroke={OD} strokeWidth="13" />
    <g transform="rotate(-12 220 190)"><path d="M120 142h158q62 0 62 58 0 60-62 60-48 0-60-48h-98Z" fill="#ffd36b" /><path d="M120 184h100q14 48 58 48 44 0 60-42 4 70-60 70-48 0-60-48h-98Z" fill="#e0a92f" /><circle cx="278" cy="200" r="27" fill={N} /><circle cx="284" cy="208" r="13" fill={O} /><path d="M176 142h36v20h-36z" fill={ND} /><path d="M256 122h28v22h-28z" fill="#e0a92f" /></g>
  </>),
  bibs: (<>
    <path fill="#ffd36b" d="M0 0h400v300H0z" /><path d="M0 226h400v74H0z" fill="#e0a92f" />
    <path d="M0 52h400v12H0z" fill="#8a4a22" /><path d="M0 60h400v4H0z" fill="#6b3615" />
    {[[52, O, OD, N], [162, W, '#d7dfea', O], [272, N, ND, O]].map(([x, a, b, c]) => <g key={x as number} transform={`translate(${x} 58)`}>
      <path d="M12 0q28 44 52 0h14q-4 36 10 56v96H-12V56Q2 36-2 0Z" fill={a as string} /><path d="M64 0h14q-4 36 10 56v96H48Q66 80 64 0Z" fill={b as string} /><path d="M-12 118H88v9H-12zm0 16H88v9H-12z" fill={c as string} /></g>)}
    <ellipse cx="336" cy="262" rx="40" ry="8" fill="#b98316" /><ellipse cx="80" cy="268" rx="34" ry="7" fill="#b98316" />
    <path d="M62 222h36v46H62z" fill="#58b4e0" /><path d="M84 222h14v46H84z" fill="#3b8fbb" /><path d="M70 208h20v16H70z" fill={N} />
    <path d="M318 232 306 262h60l-12-30Z" fill={O} /><path d="M340 232h14l12 30h-20Z" fill={OD} /><path d="M313 246h46l3 8h-52Z" fill={W} />
  </>),
  goal: (<>
    <path fill="#f8a15c" d="M0 0h400v300H0z" /><circle cx="270" cy="150" r="54" fill="#ffe0a0" />
    <path d="M0 186q100-46 210-22t190-26v162H0Z" fill="#7b4a6b" /><path d="M0 214h400v86H0z" fill="#3d6b46" /><path d="M0 262h400v38H0z" fill="#2f5638" />
    <path d="M52 214h296" stroke={W} strokeWidth="4" />
    <g stroke="#fff" strokeWidth="1.6" opacity=".75">{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${78 + i * 19} 84v130`} />)}{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M66 ${100 + i * 18}h268`} />)}</g>
    <path d="M60 214V78h280v136" fill="none" stroke={W} strokeWidth="11" /><path d="M340 214V78" stroke="#d7dfea" strokeWidth="4" transform="translate(3 0)" />
    <ellipse cx="146" cy="270" rx="26" ry="5" fill="#234229" /><circle cx="142" cy="250" r="20" fill={W} /><path d="M142 230a20 20 0 0 1 4 40q-12 1-18-6 24 0 24-22 0-8-10-12Z" fill="#d7dfea" /><path d="m142 242 8 6-3 9h-10l-3-9Z" fill={N} />
  </>),
}
export function Scene({ art, title }: { art: Art; title?: string }) {
  return (
    <svg className="scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} focusable="false">
      {scenes[art]}
    </svg>
  )
}

/** The academy's own crest, from its Facebook page. The original file should replace it. */
export function Badge({ className = 'badge' }: { className?: string }) {
  return <img src="/img/crest.webp" width={400} height={455} alt="" className={className} />
}

export function Picture({ photo, lazy = true }: { photo: Photo; lazy?: boolean }) {
  return <img src={photo.src} width={photo.w} height={photo.h} alt={photo.alt} className="scene photo" loading={lazy ? 'lazy' : undefined} />
}
