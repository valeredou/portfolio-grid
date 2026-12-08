"use client";

import i18next from "i18next";
import {
  initReactI18next,
  useTranslation as useTranslationOrg,
} from "react-i18next";
import { getOptions } from "./settings";
import en from "./locales/en/translation.json";
import fr from "./locales/fr/translation.json";

// Traductions embarquées dans le bundle : elles sont disponibles dès le premier
// rendu, côté serveur comme côté navigateur, ce qui évite les écarts d'hydratation.
if (!i18next.isInitialized) {
  i18next.use(initReactI18next).init({
    ...getOptions(),
    resources: { en: { translation: en }, fr: { translation: fr } },
    initAsync: false,
  });
}

// La langue vient toujours de l'URL (/fr ou /en) : on fixe `t` sur cette langue
// au lieu de modifier la langue globale, partagée entre les requêtes côté serveur.
export function useTranslation(lng, ns, options = {}) {
  return useTranslationOrg(ns, { ...options, lng });
}
