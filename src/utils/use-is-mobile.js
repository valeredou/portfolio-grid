"use client";

import { useSyncExternalStore } from "react";
import { isMobile } from "react-device-detect";

const subscribe = () => () => {};

// Renvoie false pendant le rendu serveur et l'hydratation, puis la vraie valeur :
// évite les écarts entre le HTML serveur et le premier rendu navigateur.
export function useIsMobile() {
  return useSyncExternalStore(
    subscribe,
    () => isMobile,
    () => false
  );
}
