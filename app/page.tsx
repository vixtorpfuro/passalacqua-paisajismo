"use client";
import { useEffect, useState } from "react";
import Header from "@/components/Header";

const BASE = "https://cdn.sanity.io/images/kcbpv06c/production/";

type SlideData = { desktop: string; mobile: string; mobileOnly?: boolean };

const slides: SlideData[] = [
  // Jardín GC
  {
    desktop: BASE + "bb27beaf134ed3c08a9029289f08470e4b08e0ab-2400x1600.jpg?w=1920&fit=max",
    mobile:  BASE + "bb27beaf134ed3c08a9029289f08470e4b08e0ab-2400x1600.jpg?w=900&fit=max",
  },
  // Los Vilos
  {
    desktop: BASE + "7b371447aac6c53cafbbcf46aacc9ce2c458bb15-1600x1068.jpg?w=1920&fit=max",
    mobile:  BASE + "7b371447aac6c53cafbbcf46aacc9ce2c458bb15-1600x1068.jpg?w=900&fit=max",
  },
  // Ranco aerial — landscape desktop, portrait mobile
  {
    desktop: BASE + "19edf65353a5ebe3025a351064ccac85ddea229d-4096x3072.jpg?w=1920&h=1080&fit=crop",
    mobile:  BASE + "6d934a9758e19a2400a16751e0ac81e1d74bd9de-4284x5712.jpg?w=900&fit=max",
  },
  // Plaza — mobile only
  {
    desktop: "",
    mobile:  BASE + "ca3aeff314da84a8ed41402b935b04d5d43baec8-4284x5712.jpg?w=900&fit=max",
    mobileOnly: true,
  },
  // Andrea Bertin Playa — mobile only
  {
    desktop: "",
    mobile:  BASE + "3bb19086181352d757d329d9134fc93107cb5ffc-960x1280.jpg?w=900&fit=max",
    mobileOnly: true,
  },
  // Casa AB Santiago
  {
    desktop: BASE + "c90a8b970c97a1a680d1085f19916ed9a4347815-2400x1589.jpg?w=1920&fit=max",
    mobile:  BASE + "f58874614d6da3b7cc42aef2caa087a961582ae9-900x1200.jpg?w=900&fit=max",
  },
  // Edificio San Damian 2 — landscape desktop, portrait mobile
  {
    desktop: BASE + "f92d21cbddc111c046ff667fd858aed7ce380f63-2000x1500.jpg?w=1920&fit=max",
    mobile:  BASE + "a388ef52b90a782820f4fd0b81e0fb0d147487e5-1500x2000.jpg?w=900&fit=max",
  },
  // Falabella aerial
  {
    desktop: BASE + "4e22e83b009581d5807ef7d51a027056bb52c5a2-2400x1770.jpg?w=1920&fit=max",
    mobile:  BASE + "4e22e83b009581d5807ef7d51a027056bb52c5a2-2400x1770.jpg?w=900&fit=max",
  },
  // Jardín FM — landscape desktop, portrait mobile
  {
    desktop: BASE + "3b5db1e591cfb6b384783d771823eae72e68870e-2400x1421.jpg?w=1920&fit=max",
    mobile:  BASE + "0412bacb44f1ea42315ee35165234fa12a1bc1de-3024x4032.jpg?w=900&fit=max",
  },
  // Jardín JG
  {
    desktop: BASE + "42e4bbe50b883af419bd23d8f5f0de6234f36426-2400x1600.jpg?w=1920&fit=max",
    mobile:  BASE + "42e4bbe50b883af419bd23d8f5f0de6234f36426-2400x1600.jpg?w=900&fit=max",
  },
];

export default function Home() {
  const [isMobile, setIsMobile] = useState(false);
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const activeSlides = isMobile ? slides : slides.filter((s) => !s.mobileOnly);
  const count = activeSlides.length;

  useEffect(() => {
    setCurrent(0);
    setPrev(null);
    setFading(false);
  }, [isMobile]);

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true);
      setPrev(current);
      setTimeout(() => {
        setCurrent((c) => (c + 1) % count);
        setFading(false);
        setPrev(null);
      }, 700);
    }, 3500);
    return () => clearInterval(interval);
  }, [current, count]);

  const goTo = (i: number) => {
    if (i === current) return;
    setFading(true);
    setPrev(current);
    setTimeout(() => {
      setCurrent(i);
      setFading(false);
      setPrev(null);
    }, 700);
  };

  const imgStyle = (opacity: number): React.CSSProperties => ({
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    opacity,
    transition: "opacity 0.7s ease-in-out",
  });

  return (
    <div style={{ backgroundColor: "#f2ede8" }}>
      <Header />
      <div style={{ position: "relative", width: "100%", height: "calc(100vh - 73px)", overflow: "hidden" }}>
        {prev !== null && (
          <img
            src={isMobile ? (activeSlides[prev]?.mobile || activeSlides[prev]?.desktop) : activeSlides[prev]?.desktop}
            alt=""
            style={imgStyle(fading ? 0 : 1)}
          />
        )}
        <img
          key={current}
          src={isMobile ? (activeSlides[current]?.mobile || activeSlides[current]?.desktop) : activeSlides[current]?.desktop}
          alt="Passalacqua Paisajismo"
          style={imgStyle(fading ? 0 : 1)}
        />
        <div style={{
          position: "absolute", bottom: "24px", left: "50%",
          transform: "translateX(-50%)", display: "flex", gap: "8px",
        }}>
          {activeSlides.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} style={{
              width: i === current ? "24px" : "8px",
              height: "8px",
              borderRadius: "4px",
              backgroundColor: i === current ? "#c8873a" : "rgba(255,255,255,0.6)",
              border: "none", cursor: "pointer",
              transition: "all 0.3s ease", padding: 0,
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}
