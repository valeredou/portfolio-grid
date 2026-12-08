"use client";

import * as THREE from "three";
import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useGLTF } from "@react-three/drei";
import { a as three } from "@react-spring/three";

const dummy = new THREE.Vector3();
const lookAtPos = new THREE.Vector3(0, 0, 0);

export default function Macbook({ open, setOpen, hinge, onScreen, lng, ...props }) {
  const group = useRef();
  const { nodes, materials } = useGLTF("/mac-draco.glb", "/draco/");
  const [hovered, setHovered] = useState(false);
  // Active ou coupe le léger mouvement de l'ordinateur
  const [movement, setMovement] = useState(true);

  const labels =
    lng === "fr"
      ? { disable: "Désactiver le mouvement", enable: "Activer le mouvement" }
      : { disable: "Disable movement", enable: "Enable movement" };

  useEffect(() => {
    document.body.style.cursor = hovered && !open ? "pointer" : "auto";
  }, [hovered, open]);

  useFrame((state) => {
    if (movement) {
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, open ? -2.5 : -4.3, 0.1);
    } else {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, 0, 0.1);
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, 0, 0.1);
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, open ? -2 : -4.3, 0.1);
    }
    state.camera.position.lerp(dummy.set(1, open ? 2 : 0, open ? -8.75 : -30), 0.1);
    state.camera.lookAt(lookAtPos);
    state.camera.updateProjectionMatrix();
  });

  return (
    <group
      ref={group}
      {...props}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      dispose={null}
    >
      <three.group rotation-x={hinge} position={[0, -0.04, 0.41]}>
        <group position={[0, 2.96, -0.13]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh material={materials.aluminium} geometry={nodes['Cube008'].geometry} />
          <mesh material={materials['matte.001']} geometry={nodes['Cube008_1'].geometry} />
          <mesh material={materials['screen.001']} geometry={nodes['Cube008_2'].geometry}>
            <Html
              className='htmlScreen'
              rotation-x={-Math.PI / 2}
              position={[0, 0.05, -0.09]}
              // distanceFactor={3.3}
              distanceFactor={2}
              transform
              occlude='blending'
              pointerEvents={open ? 'initial' : 'none'}
            >
              {/* Le contenu du portfolio est rendu ici par un portail React */}
              <div className='screen' ref={onScreen} />
            </Html>
          </mesh>
        </group>
      </three.group>
      <mesh material={materials.keys} geometry={nodes.keyboard.geometry} position={[1.79, 0, 3.45]} />
      <group position={[0, -0.1, 3.39]}>
        <mesh material={materials.aluminium} geometry={nodes['Cube002'].geometry} />
        <mesh material={materials.trackpad} geometry={nodes['Cube002_1'].geometry} />
      </group>
      <mesh material={materials.touchbar} geometry={nodes.touchbar.geometry} position={[0, -0.03, 1.2]}>
        <Html
          transform
          occlude='blending'
          rotation={[-Math.PI / 2, 0, 0]}
          position={[-2.35, 0.05, 0]}
          className='touchbar'
          distanceFactor={3}
        >
          <div
            className='esc'
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onClick={() => setOpen(false)}
          >
            {'esc'}
          </div>
          <div
            className='movement'
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onClick={() => setMovement(!movement)}
          >
            {movement ? labels.disable : labels.enable}
          </div>
        </Html>
      </mesh>
    </group>
  )
}

useGLTF.preload("/mac-draco.glb", "/draco/");
