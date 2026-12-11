"use client";
import { useState } from "react";
import { BackButtonInline, BackButtonFull } from "./BackButton";

type ImageItem = {
  url: string;
  aspectRatio: number;
};

type Props = {
  name: string;
  type?: string[];
  location?: string;
  cliente?: string;
  year?: string;
  description?: string;
  images: ImageItem[];
  backUrl: string;
};

export default function ProyectoContent({ name, type, location, cliente, year, description, images, backUrl }: Props) {
  const [infoOpen, setInfoOpen] = useState(false);

  type Group =
    | { kind: "single"; img: ImageItem }
    | { kind: "trio"; imgs: [ImageItem, ImageItem, ImageItem] }
    | { kind: "pair"; imgs: [ImageItem, ImageItem] }
    | { kind: "solo-v"; img: ImageItem };

  const isVertical = (img: ImageItem) => img.aspectRatio < 1.05;

  // Agrupar verticales de a 3, buscando en el resto del array
  const pool = [...images];
  const merged: Group[] = [];

  while (pool.length > 0) {
    const cur = pool.shift()!;
    if (isVertical(cur)) {
      const v1idx = pool.findIndex((img) => isVertical(img));
      if (v1idx !== -1) {
        const [v1] = pool.splice(v1idx, 1);
        const v2idx = pool.findIndex((img) => isVertical(img));
        if (v2idx !== -1) {
          const [v2] = pool.splice(v2idx, 1);
          merged.push({ kind: "trio", imgs: [cur, v1, v2] });
        } else {
          merged.push({ kind: "pair", imgs: [cur, v1] });
        }
      } else {
        merged.push({ kind: "solo-v", img: cur });
      }
    } else {
      merged.push({ kind: "single", img: cur });
    }
  }

  const meta = [type?.join(", "), location, year].filter(Boolean).join(" · ");

  return (
    <>
      {/* Header */}
      <div style={{ padding: "48px clamp(32px, 9vw, 160px) 40px", borderBottom: "1px solid rgba(43,37,32,0.12)" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "32px", flexWrap: "wrap" }}>
          <div style={{ flex: 1 }}>
            {meta && (
              <div style={{ fontSize: "11px", letterSpacing: "0.15em", color: "rgba(43,37,32,0.5)", textTransform: "uppercase", marginBottom: "10px" }}>
                {meta}
              </div>
            )}
            <h1 style={{
              fontSize: "2.4rem", fontWeight: "700", lineHeight: 1.05,
              color: "#2b2520", textTransform: "uppercase", letterSpacing: "-0.01em", margin: 0,
            }}>
              {name}
            </h1>
            {cliente && (
              <div style={{ fontSize: "1rem", fontWeight: "500", color: "rgba(43,37,32,0.7)", marginTop: "10px" }}>
                {cliente}
              </div>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "24px", paddingTop: "8px" }}>
            {description && (
              <button
                onClick={() => setInfoOpen(!infoOpen)}
                style={{
                  fontSize: "11px", letterSpacing: "0.15em", fontWeight: "600",
                  color: "#2b2520", background: "none", border: "1.5px solid rgba(43,37,32,0.3)",
                  cursor: "pointer", padding: "8px 18px", fontFamily: "inherit",
                }}
              >
                {infoOpen ? "— INFO" : "+ INFO"}
              </button>
            )}
            <BackButtonInline backUrl={backUrl} />
          </div>
        </div>

        {/* Descripción expandible */}
        <div style={{ maxHeight: infoOpen ? "400px" : "0", overflow: "hidden", transition: "max-height 0.4s ease" }}>
          <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "#2b2520", fontStyle: "italic", maxWidth: "680px", margin: "28px 0 0" }}>
            {description}
          </p>
        </div>
      </div>

      {/* Galería */}
      <div style={{ padding: "32px clamp(32px, 9vw, 160px) 100px" }}>
        {merged.map((g, idx) => {
          if (g.kind === "single") {
            return (
              <div key={idx} style={{ width: "100%", marginBottom: "8px", overflow: "hidden" }}>
                <img src={g.img.url} alt="" style={{ width: "100%", display: "block" }} />
              </div>
            );
          }
          if (g.kind === "trio") {
            return (
              <div key={idx} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginBottom: "8px" }}>
                {g.imgs.map((img, j) => (
                  <div key={j} style={{ overflow: "hidden", aspectRatio: "2/3" }}>
                    <img src={img.url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </div>
                ))}
              </div>
            );
          }
          if (g.kind === "pair") {
            return (
              <div key={idx} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "8px" }}>
                {g.imgs.map((img, j) => (
                  <div key={j} style={{ overflow: "hidden", aspectRatio: "2/3" }}>
                    <img src={img.url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </div>
                ))}
              </div>
            );
          }
          return (
            <div key={idx} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginBottom: "8px" }}>
              <div style={{ overflow: "hidden", aspectRatio: "2/3" }}>
                <img src={g.img.url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Volver */}
      <div style={{ padding: "40px clamp(32px, 9vw, 160px) 60px", borderTop: "1px solid rgba(43,37,32,0.12)" }}>
        <BackButtonFull backUrl={backUrl} />
      </div>
    </>
  );
}
