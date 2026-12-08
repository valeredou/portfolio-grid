"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import Portfolio from "@/components/Portfolio";

// La scène 3D n'existe que dans le navigateur (WebGL)
const Intro = dynamic(() => import("@/components/three/Intro"), { ssr: false });

/**
 * Le contenu du portfolio est d'abord rendu dans la page (HTML serveur, lisible
 * sans JavaScript et par les moteurs de recherche). Dès que l'écran du Macbook
 * (ou de l'iPhone) existe dans la scène 3D, le même contenu y est affiché, sans
 * iframe, grâce à un portail React.
 */
export default function Experience({ lng }) {
  const [screen, setScreen] = useState(null);

  useEffect(() => {
    document.documentElement.classList.add("has-3d");
    return () => document.documentElement.classList.remove("has-3d");
  }, []);

  const content = (
    <div className="portfolio-frame">
      <Portfolio lng={lng} />
    </div>
  );

  return (
    <>
      {screen ? createPortal(content, screen) : content}
      <Intro lng={lng} onScreen={setScreen} />
    </>
  );
}
