import { ImageResponse } from "next/og";
import { pointer, wordmarks } from "@/components/pixel-paths";
import { profile } from "@/data/profile";

export const alt = profile.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const cursors = [
  { left: 954, top: 208, color: "#ddb36c" },
  { left: 1100, top: 454, color: "#8db4c6" },
  { left: 128, top: 408, color: "#c8705f" },
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", position: "relative", width: "100%", height: "100%", background: "#1a1720" }}>
        <Artwork {...wordmarks.agastya} fill="#ebe3d5" scale={4} left={60} top={76} />
        <Artwork {...wordmarks.tristan} fill="#ebe3d5" scale={4} left={336} top={330} />
        {cursors.map(({ left, top, color }) => (
          <Artwork
            key={color}
            width={pointer.width}
            height={pointer.height}
            path={pointer.fill}
            fill={color}
            scale={4}
            left={left}
            top={top}
          />
        ))}
        <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 32, background: "#c8705f" }} />
      </div>
    ),
    size,
  );
}

type ArtworkProps = {
  width: number;
  height: number;
  path: string;
  fill: string;
  scale: number;
  left: number;
  top: number;
};

function Artwork({ width, height, path, fill, scale, left, top }: ArtworkProps) {
  return (
    <svg
      width={width * scale}
      height={height * scale}
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: "absolute", left, top }}
    >
      <path d={path} fill={fill} fillRule="evenodd" />
    </svg>
  );
}
