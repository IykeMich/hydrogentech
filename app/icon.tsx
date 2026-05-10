import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0b",
        }}
      >
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="12" cy="12" r="11" stroke="#fafaf9" strokeWidth="1.5" />
          <path
            d="M7 7v10M17 7v10M7 12h10"
            stroke="#fafaf9"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
