"use client";

import dynamic from "next/dynamic";

// lottie-web touche au DOM dès son chargement : on ne le charge que côté navigateur
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default Lottie;
