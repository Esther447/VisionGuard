/**
 * VisionGuard logo as vector shapes, traced from public/images/logo.jpeg.
 * Everything draws in currentColor, so the logo follows light and dark mode.
 */
const shape = {
  lidTop: "M236 420C400 190 660 33 975 33C1320 33 1590 230 1775 513H1680C1500 270 1270 137 975 137C720 137 480 255 236 420Z",
  lidBottom: "M268 636C430 850 690 992 990 992C1310 992 1570 830 1758 538H1668C1480 790 1230 905 960 905C695 905 440 785 268 636Z",
  lens: "M1131 229Q1235 262 1307 312Q1373 408 1373 522Q1373 640 1307 735Q1235 785 1131 817Q1302 705 1302 522Q1302 345 1131 229ZM1350 345Q1395 375 1420 417Q1447 468 1447 525Q1447 575 1425 620Q1395 672 1344 712Q1395 620 1395 525Q1395 430 1350 345Z",
  pupil: "M1049.9 428.5A122 122 0 1 0 1086.9 477.9A31 31 0 0 1 1061.0 485.6A31 31 0 1 1 1035.0 456.4A31 31 0 0 1 1049.9 428.5Z",
  glints: "M969.5 349.1A175 175 0 0 0 802.4 489.6M799.2 532.4A175 175 0 0 0 966.6 698.8M981.3 698.8A175 175 0 0 0 1057.0 678.1M1118.5 622.6A175 175 0 0 0 1148.8 532.3",
  traces: ["M124 467H357L445 372H523", "M63 525H405L455 471H587", "M405 525L452 576H564", "M188 582H357L447 676H589"],
  nodes: [[544, 372, 21], [608, 471, 21], [585, 576, 21], [610, 676, 21]],
  ends: [[114, 467, 9], [48, 525, 15], [178, 582, 9], [597, 372, 8]],
  letters: "M20 27H52L91 108L131 27H163L105 140H78ZM190 27H216V140H190ZM408 27H432V140H408ZM644 27H675L749 105V27H774V140H745L669 62V140H644ZM1205 140L1263 27H1290L1347 140H1316L1276 60L1236 140ZM1422 106H1452L1491 140H1457Z",
  letterLines: "M366 38.5H285Q266 38.5 266 57V65Q266 83.5 285 83.5H341Q360 83.5 360 102V110Q360 128.5 341 128.5H254M514 38.5H563Q595 38.5 595 70V97Q595 128.5 563 128.5H514Q482 128.5 482 97V70Q482 38.5 514 38.5ZM1008 38.5H925Q896 38.5 896 67V100Q896 128.5 925 128.5H1004V85H952M1065 27V98Q1065 128.5 1096 128.5H1140Q1171 128.5 1171 98V27M1373 38.5H1452Q1475 38.5 1475 60V74Q1475 95 1452 95H1385V140M1534 38.5H1600Q1635 38.5 1635 72V96Q1635 128.5 1600 128.5H1534Z",
  letterA: "M1262 139L1274.5 110L1287 139Z",
};

export const traces = shape.traces;

export const Lids = () => (
  <>
    <path className="lid-top" d={shape.lidTop} fill="currentColor" />
    <path className="lid-bottom" d={shape.lidBottom} fill="currentColor" />
  </>
);

export const Lens = () => <path d={shape.lens} fill="currentColor" />;

export const Iris = () => (
  <>
    <circle cx="974" cy="525" r="252.5" strokeWidth="57" stroke="currentColor" fill="none" />
    <path d={shape.glints} strokeWidth="13" stroke="currentColor" fill="none" />
  </>
);

export const Pupil = () => (
  <g fill="currentColor">
    <path d={shape.pupil} />
    <circle cx="1030" cy="487" r="15" />
    <circle cx="1066" cy="455" r="16" />
  </g>
);

export const Circuit = () => (
  <g fill="none" stroke="currentColor">
    <path d={shape.traces.join("")} strokeWidth="15" />
    {shape.nodes.map(([x, y, r]) => <circle key={y} cx={x} cy={y} r={r} strokeWidth="13" />)}
    {shape.ends.map(([x, y, r]) => <circle key={y} cx={x} cy={y} r={r} strokeWidth={r > 10 ? 10 : 6} />)}
  </g>
);

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="20 20 1770 985" className={className} aria-hidden>
      <Circuit />
      <Lids />
      <Lens />
      <Iris />
      <Pupil />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="18 25 1631 117" className={className} aria-hidden>
      <path d={shape.letters} fill="currentColor" />
      <path d={shape.letterLines} fill="none" stroke="currentColor" strokeWidth="24" />
      <path d={shape.letterA} fill="currentColor" opacity="0.5" />
    </svg>
  );
}
