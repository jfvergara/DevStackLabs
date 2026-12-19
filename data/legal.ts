import type { Locale } from "@/lib/i18n";

/** Privacy policy text per app. Store listings link to these pages. */
type PrivacyPolicy = {
  lastUpdated: string;
  paragraphs: Record<Locale, string[]>;
};

export const privacyPolicies: Record<string, PrivacyPolicy> = {
  obraclaro: {
    lastUpdated: "2025-03-12",
    paragraphs: {
      en: [
        "ObraClaro does not collect or send personal data to external servers. All information you enter (clients, documents, your business details) is stored only on your device.",
        "We do not use third-party analytics or advertising. We do not share data with third parties.",
      ],
      es: [
        "ObraClaro no recopila ni envía datos personales a servidores externos. Toda la información que introduces (clientes, documentos, datos de tu negocio) se guarda únicamente en tu dispositivo.",
        "No utilizamos analytics de terceros ni publicidad. No compartimos datos con terceros.",
      ],
    },
  },
  tallerpro: {
    lastUpdated: "2026-08-18",
    paragraphs: {
      en: [
        "Taller Pro does not collect or send personal data to external servers. All information you enter (clients, vehicles, documents, your workshop details) is stored only on your device.",
        "We do not use third-party analytics or advertising. We do not share data with third parties.",
      ],
      es: [
        "Taller Pro no recopila ni envía datos personales a servidores externos. Toda la información que introduces (clientes, vehículos, documentos, datos del taller) se guarda únicamente en el dispositivo.",
        "No utilizamos analytics de terceros ni publicidad. No compartimos datos con terceros.",
      ],
    },
  },
  floreriapro: {
    lastUpdated: "2026-09-09",
    paragraphs: {
      en: [
        "Florería Pro does not collect or send personal data to external servers. All information you enter (clients, orders, documents, your flower shop details) is stored only on your device.",
        "We do not use third-party analytics or advertising. We do not share data with third parties.",
      ],
      es: [
        "Florería Pro no recopila ni envía datos personales a servidores externos. Toda la información que introduces (clientes, pedidos, documentos, datos de tu florería) se guarda únicamente en el dispositivo.",
        "No utilizamos analytics de terceros ni publicidad. No compartimos datos con terceros.",
      ],
    },
  },
  banquetepro: {
    lastUpdated: "2026-12-07",
    paragraphs: {
      en: [
        "Banquete Pro does not collect or send personal data to external servers. All information you enter (clients, events, documents, your business details) is stored only on your device.",
        "We do not use third-party analytics or advertising. We do not share data with third parties.",
      ],
      es: [
        "Banquete Pro no recopila ni envía datos personales a servidores externos. Toda la información que introduces (clientes, eventos, documentos, datos de tu negocio) se guarda únicamente en tu dispositivo.",
        "No utilizamos analytics de terceros ni publicidad. No compartimos datos con terceros.",
      ],
    },
  },
  climapro: {
    lastUpdated: "2026-12-18",
    paragraphs: {
      en: [
        "Clima Pro does not collect or send personal data to external servers. All information you enter (clients, units, readings, documents, your business details) is stored only on your device.",
        "We do not use third-party analytics or advertising. We do not share data with third parties.",
      ],
      es: [
        "Clima Pro no recopila ni envía datos personales a servidores externos. Toda la información que introduces (clientes, equipos, mediciones, documentos, datos de tu negocio) se guarda únicamente en tu dispositivo.",
        "No utilizamos analytics de terceros ni publicidad. No compartimos datos con terceros.",
      ],
    },
  },
  esteticapro: {
    lastUpdated: "2026-12-18",
    paragraphs: {
      en: [
        "Estética Pro does not collect or send personal data to external servers. All information you enter (clients, appointments, color formulas, allergies, commissions, documents, your business details) is stored only on your device.",
        "Formulas and allergies are information about your clients. They never leave your phone: the app has no server to send them to.",
        "We do not use third-party analytics or advertising. We do not share data with third parties.",
      ],
      es: [
        "Estética Pro no recopila ni envía datos personales a servidores externos. Toda la información que introduces (clientes, citas, fórmulas de color, alergias, comisiones, documentos, datos de tu negocio) se guarda únicamente en tu dispositivo.",
        "Las fórmulas y alergias son información de tus clientas. Nunca salen de tu teléfono: la app no tiene un servidor al cual enviarlas.",
        "No utilizamos analytics de terceros ni publicidad. No compartimos datos con terceros.",
      ],
    },
  },
  reposteriapro: {
    lastUpdated: "2026-12-18",
    paragraphs: {
      en: [
        "Repostería Pro does not collect or send personal data to external servers. All information you enter (clients, ingredients, recipes, orders, reference photos, documents, your business details) is stored only on your device.",
        "Reference photos you choose are copied into the app's own storage on your phone. They are never uploaded.",
        "We do not use third-party analytics or advertising. We do not share data with third parties.",
      ],
      es: [
        "Repostería Pro no recopila ni envía datos personales a servidores externos. Toda la información que introduces (clientes, ingredientes, recetas, pedidos, fotos de referencia, documentos, datos de tu negocio) se guarda únicamente en tu dispositivo.",
        "Las fotos de referencia que eliges se copian al espacio de la app en tu teléfono. Nunca se suben a ningún lado.",
        "No utilizamos analytics de terceros ni publicidad. No compartimos datos con terceros.",
      ],
    },
  },
  fumigacionpro: {
    lastUpdated: "2026-12-18",
    paragraphs: {
      en: [
        "Fumigación Pro does not collect or send personal data to external servers. All information you enter (clients, services, applied products, certificates, documents, your business details) is stored only on your device.",
        "We do not use third-party analytics or advertising. We do not share data with third parties.",
      ],
      es: [
        "Fumigación Pro no recopila ni envía datos personales a servidores externos. Toda la información que introduces (clientes, servicios, productos aplicados, constancias, documentos, datos de tu negocio) se guarda únicamente en tu dispositivo.",
        "No utilizamos analytics de terceros ni publicidad. No compartimos datos con terceros.",
      ],
    },
  },
  rentapro: {
    lastUpdated: "2026-12-18",
    paragraphs: {
      en: [
        "Renta Pro does not collect or send personal data to external servers. All information you enter (properties, tenants, leases, charges, payments, receipts, expenses, your details) is stored only on your device.",
        "Your tenants' information, including names, phone numbers, ID details, and payment history, never leaves your phone: the app has no server to send it to.",
        "Renta Pro does not process payments or move money. It only records payments you received outside the app.",
        "We do not use third-party analytics or advertising. We do not share data with third parties.",
      ],
      es: [
        "Renta Pro no recopila ni envía datos personales a servidores externos. Toda la información que introduces (inmuebles, inquilinos, contratos, cargos, pagos, recibos, gastos, tus datos) se guarda únicamente en tu dispositivo.",
        "La información de tus inquilinos, incluidos nombres, teléfonos, datos de identificación e historial de pagos, nunca sale de tu teléfono: la app no tiene un servidor al cual enviarla.",
        "Renta Pro no procesa pagos ni mueve dinero. Solo registra los pagos que recibiste fuera de la app.",
        "No utilizamos analytics de terceros ni publicidad. No compartimos datos con terceros.",
      ],
    },
  },
};

export const legalSlugs = Object.keys(privacyPolicies);
