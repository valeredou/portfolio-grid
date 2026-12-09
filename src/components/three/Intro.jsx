"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { a as three } from "@react-spring/three";
import { useSpring, a as web } from "@react-spring/web";
import { ContactShadows, Environment, Html, Lightformer, OrbitControls, useProgress } from "@react-three/drei";
import { isMobile } from "react-device-detect";
import { TypeAnimation } from "react-type-animation";
import Lottie from "@/components/LottieClient";
import fleche from "/public/fleche.json";
import Macbook from "./Macbook";
import Phone from "./Phone";

const sequences = {
  fr: ["Bonjour,\n", "Bonjour,\n je m'appelle Valère", "Bonjour,\n je suis développeur web."],
  en: ["Hi,\n", "Hi,\n i'm Valère", "Hi,\n i'm a web developer."],
};

// Indicateur de chargement en DOM classique, hors du Canvas
function Loader() {
  const { active, progress } = useProgress();
  if (!active) return null;
  return <div className="intro-loader">{Math.round(progress)} %</div>;
}

export default function Intro({ lng, onScreen }) {
  // Ouvert = l'écran est zoomé et le contenu est utilisable
  const [open, setOpen] = useState(false);
  const [showClick, setShowClick] = useState(false);
  // Ce composant n'est rendu que dans le navigateur : on peut lire isMobile directement
  const mobile = isMobile;

  // Échap referme l'écran
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const spring = useSpring({ open: Number(open) });
  const seq = sequences[lng] ?? sequences.en;
  const textOffset = mobile ? 100 : 250;

  return (
    <web.main
      className="intro-scene"
      // Un clic n'importe où sur la scène ouvre l'écran, pas seulement sur l'appareil
      onClick={() => showClick && !open && setOpen(true)}
      style={{
        background: spring.open.to([0, 1], ["#f0f0f0", mobile ? "#f0f0f0" : "#0b1727"]),
      }}
    >
      <web.h1
        className={`intro-title ${mobile ? "mobile" : ""}`}
        style={{
          opacity: spring.open.to([0, 1], [1, 0]),
          transform: spring.open.to((o) => `translate3d(-50%,${o * 50 - textOffset}px,0)`),
        }}
      >
        <TypeAnimation
          sequence={[seq[0], 500, seq[1], 1000, seq[2], () => setTimeout(() => setShowClick(true), 1000)]}
          style={{ width: "100%", display: "block", textAlign: "center", whiteSpace: "pre-line" }}
          className="animated-text"
          cursor
        />
      </web.h1>
      <Loader />
      {open && !mobile && (
        <button
          type="button"
          className="intro-close"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(false);
          }}
        >
          {lng === "fr" ? "Fermer (Échap)" : "Close (Esc)"}
        </button>
      )}
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, -30], fov: 35 }} className="intro-canvas">
        <three.pointLight position={[10, 10, 10]} intensity={2} color="#f0f0f0" />
        <Suspense fallback={null}>
          {/* L'appareil est monté dès le départ pour que l'écran (et le contenu) existe tout de suite */}
          <group
            rotation={[0, Math.PI, 0]}
            visible={showClick}
            onClick={(e) => {
              if (!showClick) return;
              e.stopPropagation();
              setOpen(true);
            }}
          >
            {/* Toujours monté puis masqué : démonter un Html de drei pendant un rendu casse le DOM */}
            <Html
              className="click-container"
              occlude="blending"
              style={{ opacity: showClick && !open ? 1 : 0, transition: "opacity 0.3s", pointerEvents: "none" }}
            >
              <span className="click">{lng === "fr" ? "Cliquez ici" : "Click here"}</span>
              <Lottie animationData={fleche} loop className="lottie-animation" />
            </Html>

            {mobile ? (
              <Phone
                open={open}
                setOpen={setOpen}
                onScreen={onScreen}
                hinge={spring.open.to([0, 1], [1.575, 0])}
                scale={0.1}
              />
            ) : (
              <Macbook
                open={open}
                setOpen={setOpen}
                onScreen={onScreen}
                ready={showClick}
                hinge={spring.open.to([0, 1], [0, -1.92])}
              />
            )}
          </group>
        </Suspense>
        {/* Éclairage studio généré localement, sans fichier HDR externe */}
        <Environment resolution={256}>
          <Lightformer intensity={2} position={[0, 5, -9]} scale={[10, 10, 1]} />
          <Lightformer intensity={1.5} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 1, 1]} />
          <Lightformer intensity={1.5} position={[5, 1, -1]} rotation-y={-Math.PI / 2} scale={[20, 1, 1]} />
          <Lightformer intensity={1} position={[0, 4, 9]} rotation-y={Math.PI} scale={[10, 3, 1]} />
        </Environment>
        <OrbitControls enableZoom={false} enabled={!open} />
        <ContactShadows position={[0, -4.5, 0]} opacity={0.4} scale={20} blur={1.75} far={4.5} />
      </Canvas>
    </web.main>
  );
}
