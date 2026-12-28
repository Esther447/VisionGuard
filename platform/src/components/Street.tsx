/**
 * A street in Kigali with one building per service, in the order of lib/services.
 * Drawn twice by the homepage: once quiet, and once "lit" (in colour, with what we would build there) inside the lens.
 */
const quiet = {
  sky: "none", hillFar: "var(--st-hill-1)", hillNear: "var(--st-hill-2)", wall: "var(--st-wall)", brick: "var(--st-fill)", roof: "var(--st-fill)",
  glass: "var(--st-fill)", door: "var(--st-fill)", leaf: "var(--st-fill)", sign: "var(--st-wall)", accent: "var(--st-fill)", sun: "var(--st-fill)", road: "var(--st-road)", dome: "var(--st-wall)", line: "var(--st-line)",
};
const colour = {
  sky: "var(--lit-sky)", hillFar: "var(--lit-hill-1)", hillNear: "var(--lit-hill-2)", wall: "#fbf1e1", brick: "#c65f3a", roof: "#8a3a22",
  glass: "var(--lit-glass)", door: "#5b2a1a", leaf: "#2f9160", sign: "#1f55e0", accent: "#f4b73b", sun: "#f4b73b", road: "var(--lit-road)", dome: "#f4b73b", line: "#14203a",
};

const houses = [[-520, 268], [-440, 286], [-300, 262], [-190, 290], [20, 268], [104, 282], [196, 258], [500, 262], [584, 278], [676, 252], [905, 262], [1000, 278], [1102, 254], [1290, 270], [1380, 288], [1480, 262], [1590, 284]];
const Panel = ({ x, y, w, h, fill = "#fff" }: { x: number; y: number; w: number; h: number; fill?: string }) => <rect x={x} y={y} width={w} height={h} rx="8" fill={fill} />;

export default function Street({ lit = false }: { lit?: boolean }) {
  const c = lit ? colour : quiet;
  const tree = (x: number, r = 20) => <g key={x}><path d={`M${x} 400V${372 - r}`} /><circle cx={x} cy={366 - r} r={r} fill={c.leaf} /></g>;

  return (
    <g stroke={c.line} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      {lit && <rect x="-900" y="0" width="3000" height="440" fill={c.sky} stroke="none" />}

      {/* the hills, their houses, and the convention centre dome */}
      <path d="M-900 300Q-640 190-380 262T60 246T420 218T780 250T1140 214T1560 252T2100 230V400H-900Z" fill={c.hillFar} stroke="none" />
      <g fill={c.dome}>
        <path d="M352 262A50 50 0 0 1 452 262Z" />
        <path d="M362 238H442M377 224H427M354 251H450" fill="none" strokeWidth="1.5" />
      </g>
      <path d="M-900 340Q-600 262-300 306T200 292T620 300T1050 288T1500 306T2100 286V400H-900Z" fill={c.hillNear} stroke="none" />
      <g strokeWidth="1.5">
        {houses.map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y + 36})`}><rect width="22" height="13" fill={c.wall} /><path d="M-3 0L11-9L25 0Z" fill={i % 3 ? c.brick : c.roof} /></g>
        ))}
      </g>

      {/* road */}
      <rect x="-900" y="400" width="3000" height="60" fill={c.road} stroke="none" />
      <path d="M-900 400H2100" />
      <path d="M-900 424H2100" strokeDasharray="26 22" strokeWidth="2.5" opacity=".55" />
      {[-560, -420, -270, -130, 1330, 1470, 1620, 1760].map((x, i) => tree(x, i % 2 ? 26 : 19))}
      {[201, 594, 806, 1003].map((x) => tree(x, x === 594 ? 13 : 18))}

      {/* 1. shop: a website */}
      <g transform="translate(100 400)">
        <rect x="-70" y="-108" width="140" height="108" fill={c.wall} />
        <rect x="-76" y="-126" width="152" height="18" fill={c.brick} />
        <rect x="-58" y="-60" width="66" height="42" fill={c.glass} />
        <rect x="-46" y="-36" width="15" height="18" fill={c.accent} /><rect x="-20" y="-30" width="18" height="12" fill={c.brick} />
        <rect x="24" y="-64" width="32" height="64" fill={c.door} />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-72 + i * 24}-92H${-48 + i * 24}V-78A12 9 0 0 1 ${-72 + i * 24}-78Z`} fill={i % 2 ? c.wall : c.sign} />)}
        {lit && (
          <g>
            <Panel x={-82} y={-272} w={146} h={118} />
            <path d="M-82-254H64" /><g fill={c.brick} stroke="none"><circle cx="-72" cy="-263" r="3" /><circle cx="-62" cy="-263" r="3" fill={c.accent} /><circle cx="-52" cy="-263" r="3" fill={c.leaf} /></g>
            <rect x="-72" y="-244" width="126" height="42" rx="3" fill={c.glass} />
            <path d="M-72-202L-44-228L-22-208L2-234L34-202Z" fill={c.leaf} />
            <path d="M-72-190H-14M-72-180H-26" strokeWidth="4" /><rect x="8" y="-194" width="44" height="17" rx="4" fill={c.sign} />
            <rect x="46" y="-226" width="44" height="80" rx="7" fill="#fff" /><rect x="52" y="-217" width="32" height="22" rx="2" fill={c.accent} />
            <path d="M54-187H80M54-179H72" strokeWidth="3" /><rect x="54" y="-170" width="28" height="11" rx="3" fill={c.sign} />
          </g>
        )}
      </g>

      {/* 2. clinic: a booking system */}
      <g transform="translate(300 400)">
        <rect x="-68" y="-138" width="136" height="138" fill={c.wall} />
        <rect x="-74" y="-148" width="148" height="10" fill={c.glass} />
        {[-54, -14, 26].map((x) => <rect key={x} x={x} y="-122" width="28" height="30" fill={c.glass} />)}
        <rect x="-54" y="-68" width="28" height="30" fill={c.glass} /><rect x="26" y="-68" width="28" height="30" fill={c.glass} />
        <rect x="-16" y="-52" width="32" height="52" fill={c.door} /><path d="M0-52V0" />
        <path d="M-5-82H5V-76H11V-66H5V-60H-5V-66H-11V-76H-5Z" fill={c.leaf} />
        {lit && (
          <g>
            <Panel x={-80} y={-290} w={160} h={122} />
            <path d="M-80-282A8 8 0 0 1-72-290H72A8 8 0 0 1 80-282V-264H-80Z" fill={c.sign} /><path d="M-68-277H-22" stroke="#fff" strokeWidth="4" /><path d="M56-280L62-274L68-280" stroke="#fff" fill="none" />
            {Array.from({ length: 15 }, (_, i) => {
              const x = -70 + (i % 5) * 29, y = -254 + Math.floor(i / 5) * 27, booked = [1, 5, 8, 12, 14].includes(i);
              return <g key={i}><rect x={x} y={y} width="23" height="20" rx="3" fill={booked ? c.accent : "#eef2f9"} strokeWidth="1.5" />{booked && <path d={`M${x + 7} ${y + 10}l4 4l7-8`} fill="none" />}</g>;
            })}
          </g>
        )}
      </g>

      {/* 3. café: found on the map */}
      <g transform="translate(500 400)">
        <rect x="-62" y="-84" width="124" height="84" fill={c.brick} />
        <path d="M-78-84L0-132L78-84Z" fill={c.roof} />
        <circle cx="0" cy="-104" r="9" fill={c.wall} />
        <rect x="-48" y="-62" width="46" height="36" fill={c.glass} /><path d="M-25-62V-26M-48-44H-2" />
        <rect x="16" y="-60" width="30" height="60" fill={c.door} />
        <g><path d="M-86 0V-62" /><path d="M-114-54Q-86-86-58-54Z" fill={c.accent} /><path d="M-100-22H-72M-86-22V0" strokeWidth="3" /></g>
        {lit && (
          <g>
            <Panel x={-84} y={-296} w={168} h={32} /><circle cx="-66" cy="-281" r="6" fill="none" /><path d="M-61.5-276.5L-56-271" /><path d="M-44-280H34" strokeWidth="4" />
            <rect x="54" y="-291" width="24" height="22" rx="4" fill={c.sign} />
            <ellipse cx="0" cy="-140" rx="24" ry="6" fill={c.line} opacity=".25" stroke="none" />
            <path d="M0-142C-12-166-36-182-36-212A36 36 0 1 1 36-212C36-182 12-166 0-142Z" fill={c.sign} />
            <circle cx="0" cy="-212" r="20" fill="#fff" /><path d="M-9-218H7V-209A8 8 0 0 1-9-209ZM7-216H11A3 3 0 0 1 11-208H7M-11-200H9" fill="none" />
          </g>
        )}
      </g>

      {/* 4. farm: sensors */}
      <g transform="translate(700 400)">
        <path d="M-88 0V-46Q-88-104-30-104T28-46V0Z" fill={c.glass} />
        <path d="M-88-46H28M-30-104V0M-62-94V0M2-94V0" />
        <g fill={c.leaf}><path d="M-80 0Q-82-20-72-26Q-62-20-66 0ZM-52 0Q-54-24-44-32Q-34-24-38 0ZM-22 0Q-24-20-14-28Q-4-20-8 0ZM8 0Q6-16 14-22Q22-16 20 0Z" /></g>
        <path d="M46 0L52-78M86 0L80-78M49-38H83" />
        <rect x="42" y="-130" width="48" height="52" rx="4" fill={c.sign} /><path d="M42-114H90M42-96H90" /><path d="M48-130L66-142L84-130Z" fill={c.roof} />
        {lit && (
          <g>
            <Panel x={-78} y={-274} w={150} h={82} fill="#14203a" />
            <path d="M-66-214L-46-226L-26-220L-4-242L18-232L40-250L60-244" fill="none" stroke="#7fb0ff" strokeWidth="3.5" /><path d="M-66-206H60" stroke="#48587a" />
            <path d="M-60-262Q-68-250-60-246Q-52-250-60-262Z" fill="#7fb0ff" stroke="none" /><path d="M-46-254H-14" stroke="#fff" strokeWidth="4" />
            <path d="M-30-104V-134M66-142V-166H40V-192M-30-134V-192" fill="none" strokeDasharray="2 7" strokeWidth="3" />
            <g fill="none" stroke={c.sign} strokeWidth="3"><path d="M-44-120A20 20 0 0 1-16-120M-52-128A31 31 0 0 1-8-128" /></g>
            <circle cx="-30" cy="-108" r="7" fill={c.accent} /><circle cx="66" cy="-146" r="7" fill={c.accent} />
          </g>
        )}
      </g>

      {/* 5. a business with a blank sign: a brand */}
      <g transform="translate(900 400)">
        <rect x="-68" y="-116" width="136" height="116" fill={c.wall} />
        <path d="M-44-116V-134M44-116V-134" />
        <rect x="-62" y="-190" width="124" height="56" fill={c.sign} />
        <rect x="-54" y="-64" width="56" height="40" fill={c.glass} /><rect x="20" y="-64" width="32" height="64" fill={c.door} />
        <path d="M-74-98H74L82-76H-82Z" fill={c.accent} />
        {lit && (
          <g>
            <g fill="#fff" stroke="none"><circle cx="-38" cy="-162" r="15" /><path d="M-38-172L-29-155H-47Z" fill={c.sign} /><path d="M-12-172H46V-164H-12ZM-12-157H26V-151H-12Z" /></g>
            <circle cx="-26" cy="-44" r="11" fill="#fff" /><path d="M-26-51L-19-39H-33Z" fill={c.sign} stroke="none" />
            <Panel x={-74} y={-284} w={148} h={64} />
            {[c.sign, c.accent, c.brick, c.leaf].map((f, i) => <rect key={f} x={-64 + i * 20} y={-274} width="20" height="44" fill={f} stroke="none" />)}
            <path d="M34-238L45-270L56-238M38-248H52" fill="none" strokeWidth="4" />
          </g>
        )}
      </g>

      {/* 6. school: training */}
      <g transform="translate(1100 400)">
        <rect x="-86" y="-88" width="172" height="88" fill={c.brick} />
        <path d="M-96-88L-70-122H70L96-88Z" fill={c.roof} />
        <rect x="-18" y="-60" width="36" height="60" fill={c.door} /><path d="M0-60V0" />
        {[-74, -46, 28, 56].map((x) => <rect key={x} x={x} y="-64" width="20" height="28" fill={c.glass} />)}
        <path d="M0-122V-150" /><path d="M0-150H26L20-142L26-134H0Z" fill={c.accent} />
        {([[-62, c.sign], [-36, c.leaf], [44, c.accent], [68, c.sign]] as [number, string][]).map(([x, f]) => (
          <g key={x} transform={`translate(${x} 0)`}><path d="M-8 0V-18A8 8 0 0 1 8-18V0Z" fill={f} /><circle cy="-33" r="7" fill={lit ? "#5a3322" : c.wall} /></g>
        ))}
        {lit && (
          <g>
            <Panel x={-80} y={-280} w={160} h={106} fill="#14203a" />
            <g fill="none" strokeWidth="4.5"><path d="M-46-252L-62-238L-46-224M-18-252L-2-238L-18-224" stroke="#fff" /><path d="M-28-256L-36-220" stroke="#f4b73b" /></g>
            <path d="M16-250H62M16-238H46M16-226H56" stroke="#7fb0ff" strokeWidth="4" /><path d="M-62-204H20M-62-192H-10" stroke="#5f7299" strokeWidth="4" />
          </g>
        )}
      </g>
    </g>
  );
}
