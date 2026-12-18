"use client";
import { createElement, useState } from "react";

/* Shows a poster. The 3D viewer (about 200 KB) and the model file load only when someone asks for them. */
export default function ModelCard({ name, poster, src }: { name: string; poster: string; src: string }) {
  const [on, setOn] = useState(false);
  const start = async () => { await import("@google/model-viewer"); setOn(true); };
  return (
    <div className="model" role="button" tabIndex={0} onClick={() => !on && start()} onKeyDown={(e) => { if (!on && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); start(); } }} aria-label={on ? `${name} 3D model` : `Load the interactive 3D model of ${name}`}>
      {on ? createElement("model-viewer", { src, alt: `3D model of ${name}`, "camera-controls": true, "auto-rotate": true, "shadow-intensity": "1", exposure: "1.1", loading: "eager" }) : <img src={poster} alt={`${name}, a 3D model I made`} width={512} height={512} loading="lazy" decoding="async" />}
      <span className="pill">{on ? "Drag to rotate" : `${name}: tap to explore in 3D`}</span>
    </div>
  );
}
