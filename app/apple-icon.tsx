import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1D4ED8",
          borderRadius: 40,
        }}
      >
        <div
          style={{
            display: "flex",
            color: "#FAF9F6",
            fontSize: 108,
            fontWeight: 700,
            fontFamily: "Georgia, 'Times New Roman', serif",
            lineHeight: 1,
            marginTop: -6,
          }}
        >
          A
        </div>
      </div>
    ),
    { ...size },
  );
}
