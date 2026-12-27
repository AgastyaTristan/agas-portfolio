import { ImageResponse } from "next/og";
import { wordmarks } from "@/components/pixel-paths";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const { mark } = wordmarks;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "#1a1720",
        }}
      >
        <svg width={mark.width * 2} height={mark.height * 2} viewBox={`0 0 ${mark.width} ${mark.height}`}>
          <path d={mark.path} fill="#ebe3d5" fillRule="evenodd" />
        </svg>
      </div>
    ),
    size,
  );
}
