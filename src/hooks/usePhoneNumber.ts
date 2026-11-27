import { useSyncExternalStore } from "react";
import { SITE_CONFIG } from "../config/siteData";

/**
 * Número de teléfono que se muestra en el sitio.
 *
 * Por defecto es el número real del negocio. Cuando el visitante llega desde un
 * anuncio de Google Ads, el fragmento "Llamadas reales desde el sitio web"
 * (ver index.html) asigna un número de reenvío de Google (GFN) y lo publica en
 * `window.__gfnPhone`, disparando el evento "gfn-phone". Así Google puede contar
 * las llamadas reales de más de 60 segundos. Las llamadas al número de reenvío
 * llegan al mismo teléfono del negocio.
 */
export type PhoneNumber = { display: string; tel: string };

declare global {
  interface Window {
    __gfnPhone?: PhoneNumber;
  }
}

const DEFAULT_PHONE: PhoneNumber = {
  display: SITE_CONFIG.phoneFormatted,
  tel: SITE_CONFIG.telHref,
};

const getSnapshot = (): PhoneNumber =>
  (typeof window !== "undefined" && window.__gfnPhone) || DEFAULT_PHONE;

const subscribe = (onChange: () => void) => {
  window.addEventListener("gfn-phone", onChange);
  return () => window.removeEventListener("gfn-phone", onChange);
};

export function usePhoneNumber(): PhoneNumber {
  return useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT_PHONE);
}
