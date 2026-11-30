import { ImageResponse } from "next/og";

// Image affichée quand on partage le lien du site (WhatsApp, Instagram, Facebook).
export const alt = "Soumaya Boutique, tissus de fête à Dakar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const rings = ["#fafaf7", "#d6246e", "#f2b705", "#1b1f4b"];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#1b1f4b", color: "#fafaf7" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", flex: 1 }}>
          <div style={{ fontSize: 132, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>SOUMAYA</div>
          <div style={{ fontSize: 40, marginTop: 24, opacity: 0.9 }}>Tissus de fête, parfums et accessoires</div>
          <div style={{ fontSize: 30, marginTop: 40, color: "#f2b705" }}>Dakar · Commande sur WhatsApp</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 420, background: "#d6246e" }}>
          {rings.map((color, i) => (
            <div
              key={color}
              style={{
                position: "absolute",
                width: 320 - i * 80,
                height: 320 - i * 80,
                borderRadius: 999,
                background: color,
              }}
            />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
