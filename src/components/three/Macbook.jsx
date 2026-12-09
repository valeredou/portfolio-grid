"use client";

import * as THREE from "three";
import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useGLTF } from "@react-three/drei";
import { a as three } from "@react-spring/three";

/*
  Modèle : « MacBook Pro PROLED XDR » par Ranguel
  https://sketchfab.com/3d-models/macbook-pro-proled-xdr-3e67c4dc4c124d94a33489f844584d08
  Licence CC BY 4.0. Converti en GLB (Draco + textures WebP 1024 px) avec gltf-transform,
  sans cartes de normales (grain parasite une fois réduites), l'image d'écran (remplacée par le site)
  ni les extensions specular / transmission (shader physique trop lourd).
*/

const MODEL = "/macbook.glb";
// Le modèle est en mètres : on l'agrandit à l'échelle de la scène
const SCALE = 22;
// Écran OLED dans le repère du capot (mesuré dans le fichier)
const SCREEN = { width: 0.3022, height: 0.1988, centerZ: 0.1095, y: 0.0052 };
// Taille en pixels du contenu affiché dans l'écran
export const SCREEN_PX = { width: 1700, height: Math.round((1700 * SCREEN.height) / SCREEN.width) };

const dummy = new THREE.Vector3();
const lookAtPos = new THREE.Vector3(0, 0, 0);

export default function Macbook({ open, hinge, onScreen, ready = true, ...props }) {
  const group = useRef();
  const { nodes } = useGLTF(MODEL, "/draco/");
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered && !open ? "pointer" : "auto";
  }, [hovered, open]);

  useFrame((state) => {
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, open ? -2.2 : -3.6, 0.1);
    state.camera.position.lerp(dummy.set(0, open ? 2.2 : 0, open ? -9.5 : -30), 0.1);
    state.camera.lookAt(lookAtPos);
    state.camera.updateProjectionMatrix();
  });

  // Reprend les maillages du fichier en gardant leur matériau
  const meshes = (parent) =>
    parent.children
      .filter((c) => c.isMesh)
      .map((m) => <mesh key={m.name} geometry={m.geometry} material={m.material} castShadow />);

  const oled = nodes.Object_16;
  const root = nodes.MacBook_Pro_PROLED_XDR_3;


  return (
    <group
      ref={group}
      {...props}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      dispose={null}
    >
      <group scale={SCALE} position={[0, 0, 0.9]}>
       <group position={root.position}>
        <group position={nodes.Bottom_case_0.position}>{meshes(nodes.Bottom_case_0)}</group>
        <group position={nodes.Top_case_2.position}>{meshes(nodes.Top_case_2)}</group>
        {/* Capot : seule pièce animée */}
        <three.group position={nodes.Lid_1.position} rotation-x={hinge}>
          {nodes.Lid_1.children
            // Les vitres de l'écran sont retirées : elles voileraient le site affiché dessous
            // Les vitres de l'écran sont retirées : elles voileraient le site affiché dessous
            .filter((c) => c.isMesh && c !== oled && !/glass/i.test(c.material?.name ?? ""))
            .map((m) => (
              <mesh key={m.name} geometry={m.geometry} material={m.material} />
            ))}
          <mesh geometry={oled.geometry}>
            <meshBasicMaterial color="#141417" />
          </mesh>
          <Html
            className="htmlScreen"
            transform
            occlude="blending"
            position={[0, SCREEN.y, SCREEN.centerZ]}
            rotation={[Math.PI / 2, 0, 0]}
            distanceFactor={(SCREEN.width * 400) / SCREEN_PX.width}
            pointerEvents={open ? "auto" : "none"}
            style={{ opacity: ready ? 1 : 0, transition: "opacity 0.3s" }}
          >
            {/* Le contenu du portfolio est rendu ici par un portail React */}
            <div className="screen" ref={onScreen} />
          </Html>
        </three.group>
       </group>
      </group>
    </group>
  );
}

useGLTF.preload(MODEL, "/draco/");
