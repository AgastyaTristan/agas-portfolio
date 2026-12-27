/** Everything is drawn on a grid of 78 by 41 cells, one unit each. */
const center = { x: 19.5, y: 20.5 };

function ring(radius: number) {
  let path = "";
  for (let y = 0; y < 41; y++) {
    for (let x = 0; x < 40; x++) {
      const distance = Math.hypot(x + 0.5 - center.x, y + 0.5 - center.y);
      if (Math.abs(distance - radius) < 0.5) path += `M${x} ${y}h1v1h-1z`;
    }
  }
  return path;
}

function wave(y: number) {
  let path = "";
  for (let x = 40; x < 78; x += 5) path += `M${x} ${y + (((x - 40) / 5) % 2)}h5v1h-5z`;
  return path;
}

const lines = ring(19) + ring(14) + [11, 16, 21, 26].map(wave).join("");

export function Postmark({ place, className }: { place: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 78 41" fill="currentColor" className={className}>
      <path d={lines} shapeRendering="crispEdges" />
      <text x={center.x} y="23" textAnchor="middle" fontSize="7.2" className="font-display">
        {place}
      </text>
    </svg>
  );
}
