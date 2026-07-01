import { useEffect, useState } from "react";

const messages = [
  "Crafting Digital Experiences...",
  "Loading Projects...",
  "Preparing Portfolio...",
  "Almost Ready...",
];

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState(messages[0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          return 100;
        }
        return p + 1;
      });
    }, 22);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress < 25) setMessage(messages[0]);
    else if (progress < 50) setMessage(messages[1]);
    else if (progress < 80) setMessage(messages[2]);
    else setMessage(messages[3]);
  }, [progress]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#050816",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999999,
        overflow: "hidden",
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          width: 350,
          height: 350,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56,189,248,.18), transparent 70%)",
          filter: "blur(40px)",
          animation: "float1 8s ease-in-out infinite",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          right: "-80px",
          top: "-80px",
          background:
            "radial-gradient(circle, rgba(139,92,246,.20), transparent 70%)",
          filter: "blur(45px)",
          animation: "float2 10s ease-in-out infinite",
        }}
      />

      <div
        style={{
          position: "relative",
          textAlign: "center",
        }}
      >
        {/* PB Logo */}
        <div
  style={{
    width: 120,
    height: 120,
    margin: "auto",
    borderRadius: "50%",
    padding: 5,
    background: "linear-gradient(135deg,#38bdf8,#8b5cf6)",
    animation: "pulse 2s infinite, rotateGlow 10s linear infinite",
    boxShadow: "0 0 40px rgba(56,189,248,.35)",
  }}
>
  <img
    src="/images/icon.png"
    alt="Prachi Bhopale"
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: "50%",
      background: "#050816",
    }}
  />
</div>

        <h1
  style={{
    color: "white",
    marginTop: 28,
    fontSize: 34,
    fontWeight: 800,
    letterSpacing: "1px",
  }}
>
  Prachi Bhopale
</h1>

        <p
          style={{
            color: "#38bdf8",
            marginTop: 6,
          }}
        >
          Full Stack Developer
        </p>

        <p
          style={{
            color: "#94a3b8",
            marginTop: 20,
            height: 20,
          }}
        >
          {message}
        </p>

        <div
  style={{
    width: 300,
    height: 10,
    background: "rgba(255,255,255,.08)",
    borderRadius: 50,
    overflow: "hidden",
    marginTop: 30,
  }}
>
  <div
    style={{
      width: `${progress}%`,
      height: "100%",
      borderRadius: 50,
      background:
        "linear-gradient(90deg,#38bdf8,#8b5cf6,#22d3ee)",
      boxShadow: "0 0 18px rgba(56,189,248,.45)",
      transition: ".2s",
    }}
  />
</div>

       <p
  style={{
    marginTop: 15,
    color: "#38bdf8",
    fontSize: 18,
    fontWeight: 700,
  }}
>
  {progress}%
</p>
      </div>
    </div>
  );
}