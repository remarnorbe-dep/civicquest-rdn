import { memo, useId } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import {
  Construction,
  Flame,
  HandCoins,
  Megaphone,
  Tornado,
  TriangleAlert,
  Waves,
  ZapOff
} from 'lucide-react';
import { PH_REGIONS } from '../data/philippinesMap';
import type { RegionId } from '../data/philippinesMap';
import { GROWTH_SITES } from '../lib/nationQuizEngine';
import type {
  CrisisId,
  MapFocus,
  NationEvent,
  NationScene,
  SkyKey
} from '../lib/nationQuizEngine';

/**
 * The Philippines as a raised game board, drawn in SVG. Purely presentational: it
 * renders whatever NationScene it is given and animates the difference with CSS.
 *
 * The map fills a 250x356 box. Sea extends far past it, so any viewport shape works.
 */

interface Palette {
  deep: string;
  sea: string;
  shore: string;
  tint: string;
  tintOpacity: number;
}

const MOODS: Record<SkyKey, Palette> = {
  golden: { deep: '#14538a', sea: '#3f9fd0', shore: '#c8f4ee', tint: '#ffd27a', tintOpacity: 0.08 },
  bright: { deep: '#103f73', sea: '#2b7fb8', shore: '#9be4ea', tint: '#ffd27a', tintOpacity: 0.03 },
  hopeful: { deep: '#0d2c55', sea: '#1d5c94', shore: '#6fbfe0', tint: '#0b1a33', tintOpacity: 0.04 },
  dusk: { deep: '#0b1f3e', sea: '#173f6c', shore: '#4b8fbd', tint: '#0b1a33', tintOpacity: 0.16 },
  overcast: { deep: '#141f31', sea: '#2b3f58', shore: '#64809c', tint: '#1e293b', tintOpacity: 0.24 },
  storm: { deep: '#0a111d', sea: '#1c2c42', shore: '#4d6781', tint: '#0b1424', tintOpacity: 0.34 },
  smog: { deep: '#1d1713', sea: '#433526', shore: '#84683f', tint: '#3b2c17', tintOpacity: 0.32 },
  amber: { deep: '#200b05', sea: '#5a2410', shore: '#c2602a', tint: '#3d1607', tintOpacity: 0.3 },
  red: { deep: '#170506', sea: '#4f1112', shore: '#c2402c', tint: '#3a0a0a', tintOpacity: 0.34 },
  ash: { deep: '#08090c', sea: '#1b1e25', shore: '#45474d', tint: '#101114', tintOpacity: 0.22 },
  black: { deep: '#030405', sea: '#0c0e12', shore: '#2a2c31', tint: '#08090b', tintOpacity: 0.34 }
};

/** Which growth step lights each region. */
const LIT_AT = new Map<RegionId, number>(
  GROWTH_SITES.flatMap((site, i) => site.regions.map((id) => [id, i + 1] as const))
);

const REGION_HIT: Partial<Record<CrisisId, { regions: RegionId[]; fill: string }>> = {
  flood: { regions: ['XIII', 'II', 'IX'], fill: '#2a78b4' },
  fire: { regions: ['CAR', 'XI', 'NIR'], fill: '#a23a18' },
  typhoon: { regions: ['V', 'VIII'], fill: '#3f5f80' }
};

const LAND = {
  unlit: '#4a6f92',
  lit: '#2fa274',
  full: '#43bd82',
  noPower: '#2b5650',
  worn: '#4f5038',
  ruin: '#57524a'
};

// ---------------------------------------------------------------- iso buildings

const ISO_X = 0.87;

/** u runs back-left, v back-right, z up, from the building's front corner. */
type Point = [u: number, v: number, z: number];
const pts = (...points: Point[]) =>
  points
    .map(
      ([u, v, z]) =>
        `${((v - u) * ISO_X).toFixed(1)},${(-(u + v) * 0.5 - z).toFixed(1)}`
    )
    .join(' ');

interface Skin {
  left: string;
  right: string;
  top: string;
  trim: string;
}

const CONCRETE: Skin = { left: '#6f8db3', right: '#91adcf', top: '#3a5c88', trim: '#27466d' };
const CIVIC: Skin = { left: '#86a1c4', right: '#a9c1de', top: '#2f5180', trim: '#1f3c64' };
const GILDED: Skin = { left: '#a9bdd6', right: '#d3e0ef', top: '#2f5c94', trim: '#f0b649' };

function Windows({
  face,
  start,
  end,
  count,
  z,
  h = 7,
  w = 5
}: {
  face: 'L' | 'R';
  start: number;
  end: number;
  count: number;
  z: number;
  h?: number;
  w?: number;
}) {
  const gap = count > 1 ? (end - start - w) / (count - 1) : 0;
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const a = start + gap * i;
        const b = a + w;
        const p: Point[] =
          face === 'L'
            ? [[a, 0, z], [b, 0, z], [b, 0, z + h], [a, 0, z + h]]
            : [[0, a, z], [0, b, z], [0, b, z + h], [0, a, z + h]];
        return <polygon key={i} className="nq-win" points={pts(...p)} />;
      })}
    </>
  );
}

function SolarPanels({ w, d, h, slope = 0 }: { w: number; d: number; h: number; slope?: number }) {
  // On a flat roof slope is 0. On a gable it follows the left-facing pitch.
  const at = (v: number) => h + (slope * v) / (d / 2);
  const v0 = slope ? d * 0.1 : d * 0.25;
  const v1 = slope ? d * 0.4 : d * 0.7;
  return (
    <>
      {[0.15, 0.52].map((s) => {
        const u0 = w * s;
        const u1 = w * (s + 0.32);
        const um = (u0 + u1) / 2;
        const vm = (v0 + v1) / 2;
        return (
          <g key={s}>
            <polygon
              points={pts([u0, v0, at(v0) + 1], [u1, v0, at(v0) + 1], [u1, v1, at(v1) + 2], [u0, v1, at(v1) + 2])}
              fill="#16305a"
              stroke="#8ec5f0"
              strokeWidth="0.8"
            />
            <polyline points={pts([um, v0, at(v0) + 1], [um, v1, at(v1) + 2])} stroke="#5a92c8" strokeWidth="0.6" fill="none" />
            <polyline points={pts([u0, vm, at(vm) + 1.5], [u1, vm, at(vm) + 1.5])} stroke="#5a92c8" strokeWidth="0.6" fill="none" />
          </g>
        );
      })}
    </>
  );
}

interface BuildingProps {
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  skin?: Skin;
  roof?: 'flat' | 'gable';
  rise?: number;
  solar?: boolean;
  children?: ReactNode;
}

function Building({
  x,
  y,
  w,
  d,
  h,
  skin = CONCRETE,
  roof = 'flat',
  rise = 11,
  solar = false,
  children
}: BuildingProps) {
  const e = 2.5; // eave overhang
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon points={pts([-4, -4, 0], [w + 2, -4, 0], [w + 2, d, 0], [-4, d + 2, 0])} fill="#0a1526" opacity="0.28" />
      <g>
        <polygon points={pts([0, 0, 0], [w, 0, 0], [w, 0, h], [0, 0, h])} fill={skin.left} />
        <polygon points={pts([0, 0, 0], [0, d, 0], [0, d, h], [0, 0, h])} fill={skin.right} />
        {children}
        {roof === 'flat' ? (
          <>
            <polygon points={pts([-e, -e, h], [w + e, -e, h], [w + e, -e, h + 4], [-e, -e, h + 4])} fill={skin.trim} />
            <polygon points={pts([-e, -e, h], [-e, d + e, h], [-e, d + e, h + 4], [-e, -e, h + 4])} fill={skin.trim} opacity="0.85" />
            <polygon points={pts([-e, -e, h + 4], [w + e, -e, h + 4], [w + e, d + e, h + 4], [-e, d + e, h + 4])} fill={skin.top} />
            {solar && <SolarPanels w={w} d={d} h={h + 4} />}
          </>
        ) : (
          <>
            <polygon points={pts([0, 0, h], [0, d, h], [0, d / 2, h + rise])} fill={skin.right} />
            <polygon points={pts([-e, d + e, h - 1], [w + e, d + e, h - 1], [w + e, d / 2, h + rise], [-e, d / 2, h + rise])} fill={skin.trim} />
            <polygon points={pts([-e, -e, h - 1], [w + e, -e, h - 1], [w + e, d / 2, h + rise], [-e, d / 2, h + rise])} fill={skin.top} />
            {[0.25, 0.5, 0.75].map((t) => (
              <polyline key={t} points={pts([w * t, -e, h - 1], [w * t, d / 2, h + rise])} stroke={skin.trim} strokeWidth="0.7" opacity="0.6" fill="none" />
            ))}
            {solar && <SolarPanels w={w} d={d} h={h} slope={rise} />}
          </>
        )}
      </g>
    </g>
  );
}

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="1" cy="0" rx="9" ry="3" fill="#0a1526" opacity="0.3" />
      <ellipse cx="0" cy="-17" rx="10" ry="12" fill="#22785a" />
      <path d="M-1 -29a10 12 0 0 1 9 18a13 14 0 0 0 -9 -18z" fill="#3fae78" />
      <path d="M0 0V-16M0 -7L-4 -12M0 -10L4 -15" stroke="#16324a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Turbine({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-1.4 0L-0.7 -40h1.4L1.4 0z" fill="#dbe7f5" />
      <g transform="translate(0 -40)">
        <g className="nq-spin">
          {[0, 120, 240].map((a) => (
            <path key={a} d="M0 0L1.8 -7 0 -21 -1 -7z" fill="#f1f6fc" transform={`rotate(${a})`} />
          ))}
        </g>
        <circle r="1.7" fill="#b9cbe0" />
      </g>
    </g>
  );
}

function Stall({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon points={pts([0, 0, 0], [20, 0, 0], [20, 0, 7], [0, 0, 7])} fill="#5d7592" />
      <polygon points={pts([0, 0, 0], [0, 15, 0], [0, 15, 7], [0, 0, 7])} fill="#7f99b8" />
      <polygon points={pts([0, 0, 7], [20, 0, 7], [20, 15, 7], [0, 15, 7])} fill="#2a4160" />
      <g>
        <circle cx="-10" cy="-15" r="1.9" fill="#f59e0b" />
        <circle cx="-5.5" cy="-13" r="1.9" fill="#34d399" />
        <circle cx="-1" cy="-15.5" r="1.9" fill="#fb7185" />
        <circle cx="4" cy="-14" r="1.9" fill="#fbbf24" />
      </g>
      <path d={`M0 -7V-20M${-20 * ISO_X} -17V-30M${15 * ISO_X} -14.5V-28`} stroke="#33507a" strokeWidth="1.3" />
      <polygon points={pts([-3, -3, 18], [23, -3, 18], [23, 7, 24], [-3, 7, 24])} fill={color} />
      <polygon points={pts([-3, 17, 18], [23, 17, 18], [23, 7, 24], [-3, 7, 24])} fill={color} opacity="0.75" />
      {[2, 10, 18].map((u) => (
        <polygon key={u} points={pts([u - 2, -3, 18], [u + 2, -3, 18], [u + 2, 7, 24], [u - 2, 7, 24])} fill="#f8fafc" opacity="0.85" />
      ))}
    </g>
  );
}

// ---------------------------------------------------------------- landmarks

function Capitol() {
  return (
    <g transform="translate(-318 -268)">
      <Building x={322} y={282} w={68} d={56} h={36} skin={GILDED}>
        <Windows face="L" start={5} end={20} count={2} z={23} h={8} />
        <Windows face="L" start={48} end={63} count={2} z={23} h={8} />
        <Windows face="L" start={5} end={20} count={2} z={7} h={8} />
        <Windows face="L" start={48} end={63} count={2} z={7} h={8} />
        <Windows face="R" start={6} end={50} count={4} z={23} h={8} />
        <Windows face="R" start={6} end={50} count={4} z={7} h={8} />
        <polygon points={pts([0, 0, 17.5], [68, 0, 17.5], [68, 0, 20], [0, 0, 20])} fill={GILDED.trim} />
        <polygon points={pts([0, 0, 17.5], [0, 56, 17.5], [0, 56, 20], [0, 0, 20])} fill={GILDED.trim} opacity="0.85" />
      </Building>
      {/* Portico */}
      <g transform="translate(322 282)">
        <polygon points={pts([22, -9, 0], [46, -9, 0], [46, 0, 0], [22, 0, 0])} fill="#c9d6e6" />
        <polygon points={pts([22, -9, 0], [46, -9, 0], [46, -9, -3], [22, -9, -3])} fill="#8fa5c0" />
        <polygon className="nq-win" points={pts([28, 0, 0], [40, 0, 0], [40, 0, 15], [28, 0, 15])} />
        <polygon className="nq-win" points={pts([28, 0, 21], [40, 0, 21], [40, 0, 33], [28, 0, 33])} />
        {[23, 31, 38, 45].map((u) => (
          <polyline key={u} points={pts([u, -8, 0], [u, -8, 33])} stroke="#eef4fb" strokeWidth="2.4" />
        ))}
        <polygon points={pts([20, -10, 33], [48, -10, 33], [34, -10, 45])} fill={'#fbe3a6'} stroke={GILDED.trim} strokeWidth="1.2" />
        <circle cx={-(34 + 10) * ISO_X} cy={-(34 - 10) * 0.5 - 37} r="2.6" fill={GILDED.trim} />
      </g>
        <g transform="translate(312 210)">
          <ellipse cx="0" cy="6" rx="19" ry="9" fill="#c98f2e" />
          <path d="M-17 5a17 21 0 0 1 34 0a17 7 0 0 1 -34 0z" fill="#f5c45a" />
          <path d="M3 -15.5a17 21 0 0 1 14 20.5a17 7 0 0 1 -10 6q6 -13 -4 -26.5z" fill="#fde7a8" />
          <path d="M0 -16V-27" stroke="#fde7a8" strokeWidth="1.8" />
          <circle cy="-28" r="2.4" fill="#fff3cf" />
        </g>
    </g>
  );
}

function PhilippineFlag() {
  return (
    <g>
      <line x1="0" y1="0" x2="0" y2="-34" stroke="#dbe7f5" strokeWidth="1.3" />
      <circle cy="-35" r="1.4" fill="#fbbf24" />
      <g className="nq-flag">
        <path d="M0 -33.5h21v5.5H0z" fill="#0038a8" />
        <path d="M0 -28h21v5.5H0z" fill="#ce1126" />
        <path d="M0 -33.5l9 5.5 -9 5.5z" fill="#fff" />
        <circle cx="3.1" cy="-28" r="1.4" fill="#fcd116" />
        <g fill="#fcd116">
          <circle cx="1" cy="-31.5" r="0.5" />
          <circle cx="1" cy="-24.5" r="0.5" />
          <circle cx="7" cy="-28" r="0.5" />
        </g>
      </g>
    </g>
  );
}

const LANDMARK_SCALE = [0.5, 0.42, 0.38, 0.38, 0.4, 0.48, 0.38, 0.44, 0.46, 0.42];

/** What each growth step builds, drawn around its own ground point at (0, 0). */
const LANDMARKS: ReactNode[] = [
  // San Juanico-style bridge between Samar and Leyte
  <g key="bridge">
    <path d="M-34 8Q0 -20 34 -10" stroke="#0a1526" strokeWidth="9" opacity="0.3" fill="none" />
    <path d="M-34 4Q0 -24 34 -14" stroke="#33435c" strokeWidth="8" fill="none" />
    <path d="M-34 4Q0 -24 34 -14" stroke="#e8f0fa" strokeWidth="1.3" strokeDasharray="5 5" fill="none" />
    <path d="M-34 -1Q0 -29 34 -19M-34 9Q0 -19 34 -9" stroke="#c9d6e6" strokeWidth="1.8" fill="none" />
    <path d="M-26 -4Q-8 -48 12 -23M-26 -4Q-8 -42 12 -23" stroke="#f59e0b" strokeWidth="2.6" fill="none" />
    <path d="M-20 -8V-16M-13 -13V-27M-6 -17V-31M1 -20V-30M7 -21V-27" stroke="#f8c66d" strokeWidth="1.3" />
  </g>,
  // Dam and clean water
  <g key="water">
    <ellipse cx="0" cy="-10" rx="34" ry="15" fill="#1f6f9c" />
    <ellipse cx="0" cy="-12" rx="30" ry="12" fill="#4cc3f5" />
    <path d="M-20 -14h12M2 -10h14M-6 -18h10" stroke="#d6f3ff" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M-36 -8L0 10 36 -8V4L0 23 -36 4z" fill="#8fa9cb" />
    <path d="M-36 -8L0 10V23L-36 4z" fill="#a9c1de" />
    <path d="M-14 3V17M-24 -2V11M14 3V17M24 -2V11" stroke="#5f7da3" strokeWidth="2" />
    <path className="nq-water" d="M-4 9V24M0 11V26M4 9V24" stroke="#d6f3ff" strokeWidth="3" strokeDasharray="2 2" />
  </g>,
  // School
  <g key="school" transform="translate(-4 14)">
    <Building x={0} y={0} w={52} d={38} h={27} skin={CONCRETE}>
      <Windows face="L" start={5} end={47} count={4} z={16} />
      <Windows face="L" start={5} end={23} count={2} z={4} />
      <polygon points={pts([30, 0, 0], [38, 0, 0], [38, 0, 11], [30, 0, 11])} fill="#1b3454" />
      <Windows face="R" start={5} end={33} count={3} z={16} />
      <Windows face="R" start={5} end={33} count={3} z={4} />
      <polygon points={pts([0, 0, 12.5], [52, 0, 12.5], [52, 0, 15], [0, 0, 15])} fill="#34d399" />
      <polygon points={pts([0, 0, 12.5], [0, 38, 12.5], [0, 38, 15], [0, 0, 15])} fill="#5ee0b0" />
    </Building>
    <g transform="translate(-4 -52) scale(1.7)">
      <path d="M0 1q-5 -4 -10 -1.5v8q5 -2.5 10 1.5 5 -4 10 -1.5v-8q-5 -2.5 -10 1.5z" fill="#f8fafc" stroke="#1f3c64" strokeWidth="1" />
      <path d="M0 1v8" stroke="#1f3c64" strokeWidth="1" />
    </g>
  </g>,
  // Hospital
  <g key="hospital" transform="translate(0 12)">
    <Building x={0} y={0} w={38} d={34} h={34} skin={CIVIC}>
      <Windows face="L" start={5} end={33} count={3} z={22} />
      <Windows face="L" start={5} end={33} count={3} z={6} />
      <Windows face="R" start={5} end={29} count={3} z={22} />
      <polygon points={pts([0, 12, 0], [0, 22, 0], [0, 22, 14], [0, 12, 14])} fill="#1b3454" />
    </Building>
    <circle cx="-1" cy="-58" r="12" fill="#f8fafc" stroke="#10b981" strokeWidth="1.5" />
    <path d="M-1 -65.5V-50.5M-8.5 -58H6.5" stroke="#10b981" strokeWidth="4.6" />
  </g>,
  // Solar farm
  <g key="solar">
    {[[-18, -12], [14, -14], [-2, 4], [28, 2]].map(([x, y]) => (
      <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
        <path d="M0 2V9M-12 -3V4" stroke="#9fb4cf" strokeWidth="2" />
        <path d="M-15 -9L3 -18 14 -6 -4 4z" fill="#16305a" stroke="#9ed0f7" strokeWidth="1.4" />
        <path d="M-9.5 -2.5L8.5 -12M-6 -13.5L5 -1" stroke="#5a92c8" strokeWidth="1" />
      </g>
    ))}
    <g transform="translate(-28 -34)">
      <circle r="8" fill="#fbbf24" />
      <path className="nq-slow-spin" d="M0 -12v-5M0 12v5M-12 0h-5M12 0h5M-8.5 -8.5l-3.5 -3.5M8.5 8.5l3.5 3.5M-8.5 8.5l-3.5 3.5M8.5 -8.5l3.5 -3.5" stroke="#fbbf24" strokeWidth="2.6" strokeLinecap="round" />
    </g>
  </g>,
  // Markets and farms
  <g key="livelihood">
    <path d="M-34 2L-4 -14 12 -5 -18 11z" fill="#8fce5a" />
    <path d="M-27 -2L-11 7M-20 -5.5L-4 3.5M-12 -10L4 -1" stroke="#5d9c38" strokeWidth="1.6" />
    <Stall x={-8} y={-10} color="#f59e0b" />
    <Stall x={22} y={6} color="#3b82f6" />
    <Tree x={34} y={-8} s={0.9} />
  </g>,
  // University library
  <g key="library" transform="translate(0 14)">
    <Building x={0} y={0} w={46} d={38} h={36} skin={CIVIC} solar>
      {[6, 15, 24, 33].map((u) => (
        <polygon key={u} className="nq-win" points={pts([u, 0, 6], [u + 5, 0, 6], [u + 5, 0, 30], [u, 0, 30])} />
      ))}
      {[6, 15, 24].map((v) => (
        <polygon key={v} className="nq-win" points={pts([0, v, 6], [0, v + 5, 6], [0, v + 5, 30], [0, v, 30])} />
      ))}
    </Building>
  </g>,
  // Port: ferry and crane
  <g key="port">
    <path d="M14 8V-38M24 8V-38M14 -32L24 -22M24 -32L14 -22M14 -18L24 -8M24 -18L14 -8M-18 -38H34M19 -48L-18 -38M19 -48L34 -38M-10 -38V-26" stroke="#f59e0b" strokeWidth="2.4" fill="none" />
    <rect x="-16" y="-26" width="12" height="7" fill="#ef4444" />
    <path d="M-36 0H16L8 15H-28z" fill="#1d4ed8" />
    <path d="M-36 0H16L14.5 4H-34.5z" fill="#f8fafc" />
    <path d="M-26 0V-9H2V0zM-20 -9V-16H-6V-9z" fill="#e8f0fa" />
    <path d="M-23 -5H-1M-18 -12.5H-8" stroke="#1f3c64" strokeWidth="2.4" strokeDasharray="3 2" />
  </g>,
  // Ilocos wind farm
  <g key="wind">
    <Turbine x={-20} y={4} s={1.05} />
    <Turbine x={18} y={2} s={1.15} />
    <Turbine x={-1} y={14} s={1.35} />
  </g>,
  <Capitol key="capitol" />
];

// ---------------------------------------------------------------- effects

const SPARKS = Array.from({ length: 14 }, (_, i) => (i * 360) / 14);

/** Newly built landmark: light beam, shock rings and sparks at the site. */
function GrowthBurst({ x, y, beam }: MapFocus & { beam: string }) {
  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      <path className="nq-beam" d="M-7 0L-13 -150H13L7 0z" fill={beam} />
      <ellipse className="nq-ring" rx="14" ry="8" fill="none" stroke="#fde68a" strokeWidth="2.5" />
      <ellipse className="nq-ring nq-ring-b" rx="14" ry="8" fill="none" stroke="#5ff0b4" strokeWidth="2" />
      {SPARKS.map((a, i) => (
        <g key={a} transform={`rotate(${a})`}>
          <path className="nq-spark" d="M0 -9V-15" stroke={i % 2 ? '#fde68a' : '#6ee7b7'} strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

const CRISIS_PINS: Record<
  CrisisId,
  { Icon: typeof Flame; color: string; at: [number, number][] }
> = {
  corruption: { Icon: HandCoins, color: '#7c3aed', at: [[122, 106], [70, 222], [190, 312]] },
  flood: { Icon: Waves, color: '#1d78c1', at: [[213, 260], [132, 68], [143, 282]] },
  fire: { Icon: Flame, color: '#ea580c', at: [[104, 84], [233, 296], [140, 246]] },
  typhoon: { Icon: Tornado, color: '#475f86', at: [[160, 166], [200, 184]] },
  brownout: { Icon: ZapOff, color: '#b45309', at: [[84, 108], [124, 182], [168, 292]] },
  unrest: { Icon: Megaphone, color: '#dc2626', at: [[106, 142], [178, 236], [192, 264]] },
  collapse: { Icon: TriangleAlert, color: '#991b1b', at: [[88, 124], [150, 214], [208, 286]] }
};

/** A crisis badge that slams onto the map and keeps pulsing. */
function CrisisPin({ id, x, y, i }: { id: CrisisId; x: number; y: number; i: number }) {
  const { Icon, color } = CRISIS_PINS[id];
  return (
    <g transform={`translate(${x} ${y})`} style={{ '--i': i } as CSSProperties}>
      <circle className="nq-alarm" r="10" fill="none" stroke={color} strokeWidth="2" />
      <circle className="nq-impact" r="11" fill="none" stroke="#fff" strokeWidth="3" />
      <g className="nq-slam">
        <path d="M0 3L-5 -4H5z" fill={color} />
        <circle cy="-11" r="10.5" fill={color} stroke="#fff" strokeWidth="1.5" />
        <Icon x={-6.5} y={-17.5} width={13} height={13} color="#fff" strokeWidth={2.4} />
      </g>
    </g>
  );
}

function Blaze({ x, y, s, glow }: { x: number; y: number; s: number; glow: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle className="nq-flicker" r="22" cy="-4" fill={glow} />
      <g transform="translate(0 -8)">
        {[0, 1, 2].map((i) => (
          <circle key={i} className="nq-smoke" r="7" fill="#201c1d" style={{ animationDelay: `${-i * 1.4}s` }} />
        ))}
      </g>
      <path className="nq-flame" d="M-8 5Q-14 -6 -5 -15 -5 -8 -1 -8 -2 -18 6 -24 5 -14 10 -8 13 1 7 5z" fill="#f97316" />
      <path className="nq-flame nq-flame-b" d="M-4 5Q-7 -2 -2 -7 -1 -3 1 -3 1 -9 5 -12 4 -6 7 -2 7 3 4 5z" fill="#fde047" />
    </g>
  );
}

function TyphoonSpiral() {
  const arm = 'M0 -11C18 -14 32 -2 30 17 29 27 22 35 11 38 21 29 23 17 15 9 11 5 5 4 0 4z';
  return (
    <g transform="translate(214 150)">
      <g className="nq-typhoon-in">
        <g className="nq-typhoon">
          <circle r="25" fill="#cfe0f2" opacity="0.28" />
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} d={arm} fill="#e6eff9" opacity="0.72" transform={`rotate(${a}) scale(1.15)`} />
          ))}
          <circle r="5" fill="#1c2c42" />
          <circle r="5" fill="none" stroke="#fff" strokeWidth="1.5" />
        </g>
      </g>
    </g>
  );
}

function Protesters({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[[-15, 4], [-9, 8], [-3, 4], [4, 9], [10, 4], [16, 8]].map(([px, py], i) => (
        <g key={px} transform={`translate(${px} ${py})`}>
          <g className="nq-protest" style={{ animationDelay: `${-i * 0.19}s` }}>
            <path d="M-2.2 0V-6q2.2 -2.5 4.4 0V0z" fill="#170d10" />
            <circle cy="-9" r="1.9" fill="#170d10" />
            {i % 2 === 0 && (
              <>
                <path d="M2 -6V-15" stroke="#170d10" strokeWidth="1" />
                <rect x="-2" y="-20" width="8" height="5.5" rx="0.6" fill="#f1e5d2" />
              </>
            )}
          </g>
        </g>
      ))}
    </g>
  );
}

const CRACKS =
  'M88 62l9 14-5 12 12 16-7 14 9 12M97 76l14 3 6 11M104 104l12 2M150 158l10 12-3 9 13 8M128 200l8 12-4 10 9 9M141 222l9 2M186 184l6 14-4 12 8 15M150 262l-9 14 5 9M192 258l7 15-7 10 9 15-4 15M199 273l14 4 8 13M192 283l-13 4';

const FIREWORKS: [number, number, string][] = [
  [52, 66, '#fbbf24'],
  [196, 92, '#fb7185'],
  [36, 158, '#34d399'],
  [226, 196, '#60a5fa'],
  [84, 292, '#fbbf24']
];

/** Each plane crosses (x, y) along its heading in degrees. 9/10 uses two, 10/10 all four. */
const FLIGHTS = [
  { x: 125, y: 150, heading: -20, delay: -3.5, rest: 75 },
  { x: 95, y: 285, heading: 196, delay: -6.5, rest: 30 },
  { x: 130, y: 75, heading: 24, delay: -5, rest: -75 },
  { x: 48, y: 180, heading: -72, delay: -7.5, rest: 20 }
];

// ---------------------------------------------------------------- the map

interface PhilippinesSceneProps {
  scene: NationScene;
  label: string;
  /** The event playing out right now, if any */
  event?: NationEvent | null;
  /** True while the camera should hold on the event */
  zoomed?: boolean;
}

export const PhilippinesScene = memo(function PhilippinesScene({
  scene,
  label,
  event = null,
  zoomed = false
}: PhilippinesSceneProps) {
  const id = useId();
  const mood = MOODS[scene.sky];
  const { growth, ruin, crises } = scene;
  const has = (c: CrisisId) => crises.includes(c);
  const dark = scene.power === 'off';
  const focus = zoomed ? event?.focus : null;
  const zoom = 2.1;

  const regionFill = (region: RegionId) => {
    if (ruin >= 3) return LAND.ruin;
    for (const c of crises) {
      const hit = REGION_HIT[c];
      if (hit?.regions.includes(region)) return hit.fill;
    }
    const lit = growth >= (LIT_AT.get(region) ?? 11);
    if (ruin >= 1) return lit ? '#55603f' : LAND.worn;
    if (!lit) return LAND.unlit;
    if (dark) return LAND.noPower;
    return growth >= 9 ? LAND.full : LAND.lit;
  };

  const newSite = event?.kind !== 'crisis' && event && growth > 0 ? GROWTH_SITES[growth - 1] : null;
  const sites = ruin >= 3 ? [] : GROWTH_SITES.slice(0, growth);

  return (
    <svg
      className="nq-map-svg"
      viewBox="0 0 250 356"
      preserveAspectRatio="xMidYMid meet"
      data-power={scene.power}
      role="img"
      aria-label={label}
    >
      <defs>
        <radialGradient id={`${id}sea`} gradientUnits="userSpaceOnUse" cx="135" cy="180" r="330">
          <stop offset="0" className="nq-stop" style={{ stopColor: mood.sea }} />
          <stop offset="1" className="nq-stop" style={{ stopColor: mood.deep }} />
        </radialGradient>
        <linearGradient id={`${id}beam`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff3c4" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fde68a" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}fire`}>
          <stop offset="0" stopColor="#ff8a3c" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff5a1f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}smog`}>
          <stop offset="0" stopColor="#8a7351" stopOpacity="0.5" />
          <stop offset="1" stopColor="#8a7351" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}waves`} width="46" height="30" patternUnits="userSpaceOnUse">
          <path d="M4 8q4 -3 8 0t8 0M26 23q4 -3 8 0t8 0" stroke="#fff" strokeWidth="0.9" fill="none" strokeLinecap="round" opacity="0.14" />
        </pattern>
        <pattern id={`${id}rain`} width="34" height="46" patternUnits="userSpaceOnUse">
          <path d="M9 2l-4 14M26 24l-4 14" stroke="#cfe0f5" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        </pattern>
        <g id={`${id}land`}>
          {PH_REGIONS.map((r) => (
            <path key={r.id} d={r.d} />
          ))}
        </g>
        <clipPath id={`${id}clip`}>
          {PH_REGIONS.map((r) => (
            <path key={r.id} d={r.d} />
          ))}
        </clipPath>
      </defs>

      <g
        className="nq-camera"
        style={{
          transform: focus
            ? `translate(${125 - focus.x * zoom}px, ${186 - focus.y * zoom}px) scale(${zoom})`
            : 'translate(0px, 0px) scale(1)'
        }}
      >
        {/* Sea */}
        <rect x="-700" y="-700" width="1650" height="1750" fill={`url(#${id}sea)`} />
        <rect className="nq-waves" x="-700" y="-700" width="1650" height="1750" fill={`url(#${id}waves)`} />
        {scene.festive && (
          <g className="nq-fade" transform="translate(135 180)">
            <g className="nq-sunrays" fill="#fde68a" opacity="0.28">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                <path key={a} d="M0 0L-38 -420H38z" transform={`rotate(${a})`} />
              ))}
            </g>
          </g>
        )}

        {/* Shallow water, board thickness, then the regions */}
        <use className="nq-shore" href={`#${id}land`} style={{ stroke: mood.shore }} strokeWidth="9" opacity="0.16" />
        <use className="nq-shore" href={`#${id}land`} style={{ stroke: mood.shore }} strokeWidth="4" opacity="0.34" />
        <use href={`#${id}land`} y="6" fill="#071220" opacity="0.55" />
        <use href={`#${id}land`} y="3.5" fill={ruin >= 2 ? '#1d1a19' : '#17334a'} stroke={ruin >= 2 ? '#1d1a19' : '#17334a'} strokeWidth="0.8" />
        {PH_REGIONS.map((r) => (
          <path
            key={r.id}
            className={`nq-region ${
              has('flood') && REGION_HIT.flood?.regions.includes(r.id) && ruin < 3 ? 'nq-region-wet' : ''
            }`}
            d={r.d}
            style={{
              fill: regionFill(r.id),
              stroke:
                ruin < 1 && growth >= (LIT_AT.get(r.id) ?? 11)
                  ? scene.festive
                    ? '#ffe08a'
                    : '#8df0c6'
                  : ruin >= 2
                  ? '#0f0e0e'
                  : '#122a40'
            }}
          />
        ))}
        {newSite?.regions.map((region) => (
          <path key={`${region}-${growth}`} className="nq-region-flash" d={PH_REGIONS.find((r) => r.id === region)?.d} />
        ))}
        {event?.kind === 'crisis' && (
          <use key={`hit-${event.severity}`} className="nq-land-hit" href={`#${id}land`} fill="#ff2d1f" />
        )}
        {event?.kind === 'repair' && (
          <g clipPath={`url(#${id}clip)`}>
            <circle className="nq-heal" cx="135" cy="190" r="200" fill="none" stroke="#7df5c5" strokeWidth="34" />
          </g>
        )}
        {(ruin >= 2 || has('collapse')) && (
          <g clipPath={`url(#${id}clip)`}>
            <path className="nq-cracks" d={CRACKS} stroke="#050404" strokeWidth="2.6" fill="none" strokeLinejoin="round" />
            {ruin < 3 && <path className="nq-cracks" d={CRACKS} stroke="#ff6a2b" strokeWidth="0.8" fill="none" strokeLinejoin="round" />}
          </g>
        )}
        <rect className="nq-tint" x="-700" y="-700" width="1650" height="1750" style={{ fill: mood.tint, opacity: mood.tintOpacity }} />

        {/* Routes that tie the country together */}
        {ruin === 0 && sites.length > 1 && (
          <g fill="none" stroke="#a5f3fc" strokeWidth="1.2" strokeLinecap="round">
            {sites.slice(1).map((site, i) => {
              const from = sites[i];
              const mx = (from.x + site.x) / 2 + (site.y - from.y) * 0.16;
              const my = (from.y + site.y) / 2 - (site.x - from.x) * 0.16;
              return (
                <path key={site.label} className="nq-route" d={`M${from.x} ${from.y}Q${mx} ${my} ${site.x} ${site.y}`} strokeDasharray="1.5 3.5" opacity="0.6" />
              );
            })}
          </g>
        )}

        {/* Landmarks, back to front */}
        {ruin < 3 && (
          <g transform="translate(103 145) scale(0.5)">
            {growth < 10 && ruin < 2 && <PhilippineFlag />}
          </g>
        )}
        {sites
          .map((site, i) => ({ site, i }))
          .sort((a, b) => a.site.y - b.site.y)
          .map(({ site, i }) => (
            <g key={site.label} transform={`translate(${site.x} ${site.y}) scale(${LANDMARK_SCALE[i]})`}>
              <g className={`nq-rise ${ruin >= 2 ? 'nq-wrecked' : ''}`}>{LANDMARKS[i]}</g>
            </g>
          ))}
        {scene.festive && (
          <g transform="translate(119 142) scale(0.55)">
            <PhilippineFlag />
          </g>
        )}
        {scene.construction &&
          [[128, 176], [106, 172], [89, 92]].map(([x, y]) => (
            <g key={x} className="nq-fade" transform={`translate(${x} ${y})`}>
              <circle r="7" fill="#f59e0b" stroke="#fff" strokeWidth="1" />
              <Construction x={-4.5} y={-4.5} width={9} height={9} color="#fff" strokeWidth={2.4} />
            </g>
          ))}

        {/* Traffic when the country is thriving */}
        {growth >= 8 && crises.length === 0 && (
          <g className="nq-ferry">
            <path d="M0 0h13l-2.5 4.5H2zM3 0v-3h6v3z" fill="#f8fafc" />
            <path d="M-2 5.5q-5 1 -11 0" stroke="#fff" strokeWidth="1" opacity="0.6" fill="none" />
          </g>
        )}
        {crises.length === 0 &&
          FLIGHTS.slice(0, growth >= 10 ? 4 : growth >= 9 ? 2 : 0).map((f) => (
            <g key={f.heading} transform={`translate(${f.x} ${f.y}) rotate(${f.heading})`}>
              <g
                className="nq-plane"
                style={{ '--rest': `${f.rest}px`, animationDelay: `${f.delay}s` } as CSSProperties}
              >
                <path d="M-15 -4.5H-34M-15 4.5H-34" stroke="#fff" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
                {/* Seen from above, nose toward +x, so rotating to the heading always flies it forward */}
                <path d="M12 0C12 -1.3 9.5 -1.8 7 -1.8H3L-4 -11H-7L-3.5 -1.8H-8.5L-11.5 -5H-13.5L-12 0 -13.5 5H-11.5L-8.5 1.8H-3.5L-7 11H-4L3 1.8H7C9.5 1.8 12 1.3 12 0Z" fill="#fff" stroke="#1b4b78" strokeWidth="0.5" />
              </g>
            </g>
          ))}

        {/* Crises */}
        {has('typhoon') && ruin < 3 && <TyphoonSpiral />}
        {has('flood') && ruin < 3 && (
          <g className="nq-surge" fill="none" stroke="#d6efff" strokeWidth="1.5" strokeLinecap="round">
            <path d="M198 252q4 -3 8 0t8 0M204 270q4 -3 8 0t8 0M122 82q4 -3 8 0t8 0M124 98q4 -3 8 0t8 0M140 274q4 -3 8 0" />
          </g>
        )}
        {(has('fire') || ruin === 2) && (
          <g className="nq-fade">
            <Blaze x={96} y={94} s={0.9} glow={`url(#${id}fire)`} />
            <Blaze x={112} y={82} s={0.7} glow={`url(#${id}fire)`} />
            <Blaze x={226} y={284} s={0.85} glow={`url(#${id}fire)`} />
            <Blaze x={150} y={244} s={0.75} glow={`url(#${id}fire)`} />
            {ruin === 2 && <Blaze x={124} y={140} s={0.9} glow={`url(#${id}fire)`} />}
            {ruin === 2 && <Blaze x={190} y={200} s={0.9} glow={`url(#${id}fire)`} />}
          </g>
        )}
        {has('unrest') && ruin < 3 && (
          <g className="nq-fade">
            <Protesters x={104} y={146} />
            <Protesters x={174} y={241} />
            <Protesters x={190} y={269} />
          </g>
        )}
        {ruin === 3 && (
          <g>
            {[[104, 100], [150, 212], [205, 270]].map(([x, y]) => (
              <g key={x} transform={`translate(${x} ${y})`}>
                {[0, 1, 2].map((i) => (
                  <circle key={i} className="nq-smoke" r="8" fill="#3b3b40" style={{ animationDelay: `${-i * 1.4}s` }} />
                ))}
              </g>
            ))}
          </g>
        )}
        {scene.lastLantern && (
          <g className="nq-flicker" transform="translate(103 141)">
            <circle r="26" fill={`url(#${id}fire)`} />
            <rect x="-2.5" y="-4" width="5" height="7" rx="1" fill="#ffe2a0" />
          </g>
        )}
        {crises.flatMap((c) =>
          ruin === 3 ? [] : CRISIS_PINS[c].at.map(([x, y], i) => <CrisisPin key={`${c}${i}`} id={c} x={x} y={y} i={i} />)
        )}

        {event?.kind === 'growth' && event.focus && (
          <GrowthBurst key={`burst-${growth}`} x={event.focus.x} y={event.focus.y} beam={`url(#${id}beam)`} />
        )}
      </g>

      {/* Weather sits in front of the camera */}
      {(has('brownout') || scene.sky === 'smog') && (
        <g className="nq-fade nq-smog" fill={`url(#${id}smog)`}>
          <ellipse cx="30" cy="110" rx="170" ry="60" />
          <ellipse cx="220" cy="230" rx="180" ry="70" />
        </g>
      )}
      {scene.rain && (
        <g className="nq-fade">
          <rect className="nq-rain" x="-700" y="-900" width="1650" height="1950" fill={`url(#${id}rain)`} />
        </g>
      )}
      {scene.festive &&
        FIREWORKS.map(([x, y, color], i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <g className="nq-firework" style={{ animationDelay: `${i * 0.55 + 0.6}s` }}>
              {SPARKS.map((a) => (
                <path key={a} d="M0 -7V-20" stroke={color} strokeWidth="2" strokeLinecap="round" transform={`rotate(${a})`} />
              ))}
            </g>
          </g>
        ))}
    </svg>
  );
});
