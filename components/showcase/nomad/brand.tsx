// The official NOMAD wordmark and camel for the interface. The outline of the letters was taken from the client's own file
// (every edge within 2.5 units of 2001); the camel is the client's drawing, used as a mask. Neither is redrawn.
import type { CSSProperties } from "react";

/** The letters N M A D and the point under the A, then the ring of the O, in a box of 2001 x 242. */
export const LETTERS =
  "M1678.2 19.2L1678.2 47.5C1741.7 47.5 1805.2 47.5 1868.6 47.5C1877.1 47.5 1885.5 47.7 1893.9 49.1C1919.9 53.6 1946.5 68.4 1958 93.2C1962.3 102.5 1963.7 112.6 1962.9 122.8C1960.8 153.6 1938.1 177.1 1909.7 186.7C1882 196.1 1851.2 193 1822.5 193.1C1774.4 193.1 1726.3 193.2 1678.2 193.2L1678.2 220.5C1728.3 220.5 1778.4 220.5 1828.4 220.4C1858.8 220.4 1890.3 223.3 1919.5 213.5C1952.1 202.7 1983.5 176.9 1992.2 142.5C1994.9 131.9 1994.9 120.8 1993.8 110C1990.3 76.7 1970.1 51.4 1941.2 35.6C1906.4 16.6 1872.2 19.5 1834.1 19.4C1782.2 19.4 1730.2 19.1 1678.2 19.2ZM787.2 227.2L817.5 227.2C817.6 198.4 817.4 169.7 817.1 140.9C816.9 124 814.6 105.8 819.9 89.4C831.6 53.7 867.8 37.9 901.9 53.6C918.6 61.3 955.5 97.2 970.9 111.4C978.5 118.3 990.1 132.6 1001 132.8C1012.3 133.1 1024.9 118.2 1032.9 111.1C1048.3 97.5 1087.9 60.5 1104 53.1C1135.4 38.7 1170.8 54.6 1182.5 86.7C1188.5 103.2 1186.6 121.4 1186.5 138.6C1186.3 168.1 1186.1 197.7 1186.2 227.2L1216.5 227.2C1216.6 200.4 1216.4 173.7 1216.2 146.9C1216.1 127.1 1218.1 101.4 1213.2 82.5C1204.5 48.6 1172.4 23 1138 19.6C1125.3 18.3 1112.3 19.6 1100.1 23.6C1074 32.1 1054.2 53.6 1034.3 71.5C1026 79 1014.1 93.3 1002.2 93.6C990 94 978.3 79.6 970 72C949.9 53.5 930.3 32.9 903.8 23.9C892.2 20 880.1 18.6 867.9 19.2C830.8 21.2 799 46.3 790.3 82.8C785.9 100.9 787.7 127.9 787.6 147C787.3 173.7 787.1 200.5 787.2 227.2ZM1249.3 227.2L1284.7 227.2C1317.7 182.4 1348.6 136.1 1380 90.1C1392.8 71.2 1405.8 45.6 1432 45.5C1458.8 45.5 1472.4 71.6 1486 90.6C1504.9 117.3 1524 144 1543 170.6C1556.5 189.6 1569.8 208.7 1584 227.2L1622.2 227.2C1584.9 176.2 1548 124.9 1511.3 73.5C1503.9 63.2 1497 52.3 1488.5 42.9C1471.1 23.9 1445.7 14.5 1420.2 17.9C1384.9 22.6 1369 50.8 1350.9 77.5C1317.1 127.5 1283.3 177.4 1249.3 227.2ZM7.4 17.2L6.4 227.2L37.5 227.2L37.5 43.5C71.7 43.5 105.8 43.6 140 43.6C166.6 43.6 192.8 42.5 217.4 54.5C244.8 67.9 262.1 91.9 280.7 115.1C293.9 131.6 307.1 148 320.3 164.5C338.7 187.6 354.8 208.1 377.8 227.2L417.4 227.2C402.8 213 388.4 198.4 374.9 183.1C352.1 157.1 330.9 129.7 309 103C286.2 75.3 267 46.8 233.7 30.7C202.5 15.8 169 17.4 135.3 17.3C92.6 17.3 50 17.1 7.4 17.2ZM1414.5 154.7a18.1 18.1 0 1 0 36.3 0a18.1 18.1 0 1 0 -36.3 0Z";
export const RING =
  "M699.5 120.2C699.5 192.3 634.7 234.2 568 234.2C501.3 234.2 436.5 192.3 436.5 120.2C436.5 48 501.3 6.1 568 6.1C634.7 6.1 699.5 48 699.5 120.1ZM670 120.1C670 176.1 619.1 204.7 568.4 204.7C517.7 204.7 466.8 176.1 466.8 120.1C466.8 64.1 517.7 35.5 568.4 35.5C619.1 35.5 670 64.1 670 120.1Z";
/** where the O stands in that box: centre and inner radii, for the sun */
export const O = { x: 568.4, y: 120.1, rx: 101.6, ry: 84.6 };

/**
 * The wordmark. With `sun`, the O carries its light: a small dark disc, a glow and one long streak, as in the brand's own
 * artwork. Colour follows the text around it.
 */
export function Word({ className, sun = false, title }: { className?: string; sun?: boolean; title?: string }) {
  return (
    <svg className={`nm-word${className ? ` ${className}` : ""}`} viewBox="0 0 2001 242" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} fill="currentColor">
      <path d={LETTERS} />
      <path d={RING} fillRule="evenodd" />
      {sun && (
        <g className="nm-word-sun">
          <ellipse className="nm-word-glow" cx={O.x} cy={O.y} rx="62" ry="50" />
          <path className="nm-word-streak" d={`M${O.x - 250} ${O.y}Q${O.x} ${O.y - 13} ${O.x + 250} ${O.y}Q${O.x} ${O.y + 13} ${O.x - 250} ${O.y}Z`} />
          <circle className="nm-word-disc" cx={O.x} cy={O.y} r="21" />
        </g>
      )}
    </svg>
  );
}

/** The camel on its own. */
export function Camel({ className, size, title, style }: { className?: string; size?: number; title?: string; style?: CSSProperties }) {
  return <span className={`nm-camel${className ? ` ${className}` : ""}`} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} style={size ? { width: size, ...style } : style} />;
}

/** Camel over wordmark, in the proportions of the brand's own artwork. */
export function Signature({ className, title = "NOMAD" }: { className?: string; title?: string }) {
  return (
    <span className={`nm-signature${className ? ` ${className}` : ""}`} role="img" aria-label={title}>
      <Camel />
      <Word />
    </span>
  );
}
