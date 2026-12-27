const icons = {
  close: {
    viewBox: "0 0 7 7",
    path: "M0 0h2v1h1v1h1v-1h1v-1h2v2h-1v1h-1v1h1v1h1v2h-2v-1h-1v-1h-1v1h-1v1h-2v-2h1v-1h1v-1h-1v-1h-1z",
  },
  previous: {
    viewBox: "0 0 10 9",
    path: "M4 0h1v3h5v3h-5v3h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h1v-1h1v-1h1v-1h1z",
  },
  next: {
    viewBox: "0 0 10 9",
    path: "M5 0h1v1h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v1h-1v-3h-5v-3h5z",
  },
  play: {
    viewBox: "0 0 10 9",
    path: "M0 0h2v1h2v1h2v1h2v1h2v1h-2v1h-2v1h-2v1h-2v1h-2z",
  },
  chart: {
    viewBox: "0 0 17 17",
    path: "M0 12h2v5h-2zM3 7h2v10h-2zM6 9h2v8h-2zM9 3h2v14h-2zM12 5h2v12h-2zM15 0h2v17h-2z",
  },
} as const;

type PixelIconProps = { name: keyof typeof icons; className?: string };

export function PixelIcon({ name, className }: PixelIconProps) {
  return (
    <svg aria-hidden="true" viewBox={icons[name].viewBox} shapeRendering="crispEdges" className={className}>
      <path fill="currentColor" d={icons[name].path} />
    </svg>
  );
}
