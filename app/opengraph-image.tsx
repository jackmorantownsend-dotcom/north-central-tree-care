import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "North Central Tree Care, tree service in North Central Massachusetts";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#17352b",
          color: "#f4f0e6",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, color: "#e2b15a" }}>
          NORTH CENTRAL TREE CARE
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 68, lineHeight: 1.05, maxWidth: 900 }}>
          Tree service for Fitchburg, Leominster, Gardner, and the hill towns.
        </div>
        <div style={{ display: "flex", fontSize: 28 }}>
          Removal · Pruning · Stump grinding · Storm cleanup
        </div>
      </div>
    ),
    size,
  );
}
