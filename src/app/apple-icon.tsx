import { ImageResponse } from "next/og";
import { pointer } from "@/components/pixel-paths";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#1a1720" }}>
        <svg
          width={pointer.width * 7}
          height={pointer.height * 7}
          viewBox={`0 0 ${pointer.width} ${pointer.height}`}
          style={{ margin: "24px 0 0 48px" }}
        >
          <path d={pointer.fill} fill="#ddb36c" fillRule="evenodd" />
        </svg>
      </div>
    ),
    size,
  );
}
