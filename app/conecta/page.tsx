"use client";
import { useState } from "react";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const WHATSAPP = "56995389616";

function waUrl(nombre: string, mail: string, telefono: string, comuna: string, superficie: string) {
  const partes = [
    `Hola, me gustaría cotizar un proyecto.`,
    nombre ? `Nombre: ${nombre}` : "",
    mail ? `Mail: ${mail}` : "",
    telefono ? `Teléfono: ${telefono}` : "",
    comuna ? `Comuna: ${comuna}` : "",
    superficie ? `Superficie estimada: ${superficie} m²` : "",
  ].filter(Boolean).join("\n");
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(partes)}`;
}

const hermanas = [
  { src: "/home/portrait-01.jpg", name: "Sofía Passalacqua" },
  { src: "/home/portrait-02.jpg", name: "María José Passalacqua" },
  { src: "/home/portrait-03.jpg", name: "Valentina Passalacqua" },
];

export default function ConectaPage() {
  const [nombre, setNombre] = useState("");
  const [mail, setMail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [comuna, setComuna] = useState("");
  const [superficie, setSuperficie] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre || !mail) return;
    // WhatsApp asegura que la solicitud llegue aunque falle el envío por correo
    try { window.open(waUrl(nombre, mail, telefono, comuna, superficie), "_blank"); } catch {}
    try {
      await fetch("https://formsubmit.co/ajax/vpellegrini@furo.company", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Nueva solicitud de cotización · ${nombre}`,
          _cc: "oficina@passalacquapaisajismo.cl",
          _replyto: mail,
          _template: "table",
          _captcha: "false",
          Nombre: nombre,
          Mail: mail,
          Teléfono: telefono || "—",
          Comuna: comuna || "—",
          "Superficie (m²)": superficie || "—",
          Origen: typeof window !== "undefined" ? (new URLSearchParams(window.location.search).get("utm_source") ? `${new URLSearchParams(window.location.search).get("utm_source")} · ${new URLSearchParams(window.location.search).get("utm_content") || ""}` : "web") : "web",
          Fecha: new Date().toLocaleString("es-CL", { timeZone: "America/Santiago" }),
        }),
      });
    } catch {
      // si falla el envío, igual queda el botón de WhatsApp
    }
    try { (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "Lead", { content_name: "cotizacion" }); } catch {}
    setEnviado(true);
  };

  return (
    <div style={{ backgroundColor: "#f2ede8", minHeight: "100vh" }}>
      <Header />

      <div className="grid-2col" style={{ minHeight: "calc(100vh - 73px)", borderBottom: "1px solid rgba(43,37,32,0.12)" }}>

        {/* Columna izquierda — equipo */}
        <div style={{
          padding: "60px 40px 60px 24px",
          borderRight: "1px solid rgba(43,37,32,0.12)",
          display: "flex",
          flexDirection: "column",
        }}>
          <div style={{ fontSize: "11px", letterSpacing: "0.15em", color: "#c8873a", fontWeight: "600", marginBottom: "24px" }}>
            COTIZA
          </div>
          <h1 style={{ fontSize: "1.6rem", fontWeight: "700", color: "#2b2520", lineHeight: 1.2, marginBottom: "12px" }}>
            Hablemos de tu jardín.
          </h1>
          <p style={{ fontSize: "14px", lineHeight: 1.7, color: "rgba(43,37,32,0.7)", marginBottom: "36px" }}>
            Escríbenos directamente por WhatsApp<br />o completa el formulario y te contactamos.
          </p>

          {/* Fotos de las hermanas */}
          <div style={{ display: "flex", gap: "16px", marginBottom: "36px", flexWrap: "wrap" }}>
            {hermanas.map((h) => (
              <div key={h.src} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                <div style={{ width: "80px", height: "80px", borderRadius: "50%", overflow: "hidden", border: "2px solid rgba(43,37,32,0.12)" }}>
                  <Image
                    src={h.src}
                    alt={h.name}
                    width={80}
                    height={80}
                    style={{ objectFit: "cover", width: "100%", height: "100%" }}
                  />
                </div>
                <div style={{ fontSize: "10px", color: "rgba(43,37,32,0.6)", letterSpacing: "0.05em", textAlign: "center", maxWidth: "80px", lineHeight: 1.3 }}>
                  {h.name.split(" ")[0]}
                </div>
              </div>
            ))}
          </div>

          {/* Contacto directo */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex", alignItems: "center", gap: "14px",
                textDecoration: "none",
                padding: "14px 20px",
                backgroundColor: "#25D366",
                borderRadius: "2px",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.1em", color: "white" }}>
                ESCRIBIR POR WHATSAPP
              </span>
            </a>

            <a href="mailto:oficina@passalacquapaisajismo.cl" style={{ display: "flex", alignItems: "center", gap: "14px", textDecoration: "none" }}>
              <div style={iconCircle}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <div>
                <div style={iconLabel}>EMAIL</div>
                <div style={iconText}>oficina@passalacquapaisajismo.cl</div>
              </div>
            </a>

            <a href="https://www.instagram.com/passalacquapaisajismo" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "14px", textDecoration: "none" }}>
              <div style={iconCircle}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </div>
              <div>
                <div style={iconLabel}>INSTAGRAM</div>
                <div style={iconText}>@passalacquapaisajismo</div>
              </div>
            </a>
          </div>
        </div>

        {/* Columna derecha — formulario */}
        <div style={{ padding: "60px 24px 60px 48px" }}>
          <div style={{ fontSize: "11px", letterSpacing: "0.15em", color: "rgba(43,37,32,0.5)", marginBottom: "32px", fontWeight: "600" }}>
            CUENTANOS DE TU PROYECTO
          </div>

          {enviado ? (
            <div style={{ padding: "40px 0" }}>
              <div style={{ fontSize: "1.3rem", fontWeight: "700", color: "#2b2520", marginBottom: "12px" }}>
                ¡Gracias! 🌿
              </div>
              <p style={{ fontSize: "14px", color: "rgba(43,37,32,0.7)", lineHeight: 1.7, marginBottom: "24px" }}>
                Recibimos tu mensaje y te escribimos pronto.
              </p>
              <a
                href={waUrl(nombre, mail, telefono, comuna, superficie)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "10px",
                  padding: "14px 24px", backgroundColor: "#25D366",
                  color: "white", fontSize: "12px", fontWeight: "700",
                  letterSpacing: "0.1em", textDecoration: "none", borderRadius: "2px",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                ESCRIBIR POR WHATSAPP TAMBIÉN
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0" }}>

              <div className="grid-form-2col">
                <div>
                  <label style={labelStyle}>NOMBRE *</label>
                  <input
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Tu nombre"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>MAIL *</label>
                  <input
                    required
                    type="email"
                    value={mail}
                    onChange={(e) => setMail(e.target.value)}
                    placeholder="tu@mail.com"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div className="grid-form-2col">
                <div>
                  <label style={labelStyle}>TELÉFONO</label>
                  <input
                    type="tel"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    placeholder="+56 9 ..."
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>COMUNA</label>
                  <input
                    value={comuna}
                    onChange={(e) => setComuna(e.target.value)}
                    placeholder="Ej: Las Condes"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ marginBottom: "28px" }}>
                <label style={labelStyle}>SUPERFICIE ESTIMADA (m²)</label>
                <input
                  type="number"
                  min={1}
                  value={superficie}
                  onChange={(e) => setSuperficie(e.target.value)}
                  placeholder="Ej: 150"
                  style={inputStyle}
                />
              </div>

              <button type="submit" style={{
                padding: "16px 32px", backgroundColor: "#c8873a", color: "#f2ede8",
                fontSize: "11px", fontWeight: "700", letterSpacing: "0.15em",
                border: "none", cursor: "pointer", width: "100%", marginBottom: "12px",
                fontFamily: "inherit",
              }}>
                ENVIAR →
              </button>

              <a
                href={waUrl(nombre, mail, telefono, comuna, superficie)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
                  padding: "14px 32px",
                  backgroundColor: "#25D366",
                  color: "white", fontSize: "11px", fontWeight: "700",
                  letterSpacing: "0.12em", textDecoration: "none",
                  marginBottom: "16px",
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                O ESCRIBIR POR WHATSAPP
              </a>

              <div style={{ fontSize: "12px", color: "rgba(43,37,32,0.5)", textAlign: "center" }}>
                Te respondemos en menos de 24 horas hábiles
              </div>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

const iconCircle: React.CSSProperties = {
  width: "30px", height: "30px",
  border: "2px solid #2b2520", color: "#2b2520",
  display: "flex", alignItems: "center", justifyContent: "center",
  borderRadius: "50%", flexShrink: 0,
};

const iconLabel: React.CSSProperties = {
  fontSize: "10px", letterSpacing: "0.15em",
  color: "rgba(43,37,32,0.5)", marginBottom: "2px",
};

const iconText: React.CSSProperties = {
  fontSize: "13px", color: "#2b2520",
};

const labelStyle: React.CSSProperties = {
  display: "block", fontSize: "10px", letterSpacing: "0.15em",
  fontWeight: "600", color: "rgba(43,37,32,0.6)", marginBottom: "8px",
};

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "12px 14px",
  backgroundColor: "rgba(43,37,32,0.04)",
  border: "none", borderBottom: "1px solid rgba(43,37,32,0.12)",
  fontSize: "13px", color: "#2b2520", outline: "none",
  fontFamily: "inherit", marginBottom: "20px", boxSizing: "border-box",
};
