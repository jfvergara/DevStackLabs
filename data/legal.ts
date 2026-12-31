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
    lastUpdated: "2026-12-20",
    paragraphs: {
      en: [
        "Clima Pro does not collect or send personal data to external servers. All information you enter (clients, units, readings, documents, your business details) is stored only on your device.",
        "The app only asks for access to your photos so you can pick your business logo.",
        "The one-time purchase that unlocks the app is processed by the store (App Store or Google Play); Clima Pro does not receive or store your payment details.",
        "We do not use third-party analytics or advertising. We do not share data with third parties.",
      ],
      es: [
        "Clima Pro no recopila ni envía datos personales a servidores externos. Toda la información que introduces (clientes, equipos, mediciones, documentos, datos de tu negocio) se guarda únicamente en tu dispositivo.",
        "La app solo pide acceso a tus fotos para que elijas el logo de tu negocio.",
        "La compra única que desbloquea la app la procesa la tienda (App Store o Google Play); Clima Pro no recibe ni guarda tus datos de pago.",
        "No utilizamos analytics de terceros ni publicidad. No compartimos datos con terceros.",
      ],
    },
  },
  esteticapro: {
    lastUpdated: "2026-12-20",
    paragraphs: {
      en: [
        "Estética Pro does not collect or send personal data to external servers. All information you enter (clients, appointments, color formulas, allergies, staff, commissions, documents, your business details) is stored only on your device.",
        "Formulas, allergies, and preferences are information about your clients. They never leave your phone: the app has no account, server, sync, or cloud backup. They only leave if you choose to share a client file or a document yourself, for example over WhatsApp.",
        "The app only asks for access to your photos so you can pick your salon logo. It does not access your location, contacts, camera, or calendar.",
        "The one-time purchase that unlocks the app is processed by the store (App Store or Google Play); Estética Pro does not receive or store your payment details.",
        "We do not use third-party analytics or advertising. We do not share data with third parties.",
      ],
      es: [
        "Estética Pro no recopila ni envía datos personales a servidores externos. Toda la información que introduces (clientes, citas, fórmulas de color, alergias, profesionales, comisiones, documentos, datos de tu salón) se guarda únicamente en tu dispositivo.",
        "Las fórmulas, alergias y preferencias son información de tus clientas. Nunca salen de tu teléfono: la app no tiene cuenta, servidor, sincronización ni respaldo en la nube. Solo salen si tú decides compartir una ficha o un documento, por ejemplo por WhatsApp.",
        "La app solo pide acceso a tus fotos para que elijas el logo de tu salón. No accede a tu ubicación, contactos, cámara ni calendario.",
        "La compra única que desbloquea la app la procesa la tienda (App Store o Google Play); Estética Pro no recibe ni guarda tus datos de pago.",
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
    lastUpdated: "2026-12-31",
    paragraphs: {
      en: [
        "Renta Pro does not collect or send personal data to external servers. All information you enter (properties, tenants, leases, charges, payments, receipts, expenses, your details) is stored only on your device.",
        "Your tenants' information, including names, phone numbers, ID details, and payment history, never leaves your phone: the app has no server to send it to.",
        "Renta Pro does not process payments or move money. It only records payments you received outside the app.",
        "Reminders are local notifications scheduled on your phone. They only reach you, the landlord; tenants never receive them.",
        "A backup is a file you save wherever you choose. DevStackLabs never receives it.",
        "When you send a reminder by WhatsApp or text, or call a tenant, Renta Pro opens the app you choose (WhatsApp, Messages, Phone) with the message ready. Renta Pro does not send messages or make calls on its own, and it does not read your contacts.",
        "The app only asks for access to your photos so you can pick your logo and attach payment proofs. Those photos are copied into the app's own storage on your phone and are never uploaded.",
        "The one-time purchase that unlocks the app is processed by the store (App Store or Google Play); Renta Pro does not receive or store your payment details.",
        "We do not use third-party analytics or advertising. We do not share data with third parties.",
      ],
      es: [
        "Renta Pro no recopila ni envía datos personales a servidores externos. Toda la información que introduces (inmuebles, inquilinos, contratos, cargos, pagos, recibos, gastos, tus datos) se guarda únicamente en tu dispositivo.",
        "La información de tus inquilinos, incluidos nombres, teléfonos, datos de identificación e historial de pagos, nunca sale de tu teléfono: la app no tiene un servidor al cual enviarla.",
        "Renta Pro no procesa pagos ni mueve dinero. Solo registra los pagos que recibiste fuera de la app.",
        "Los avisos son notificaciones locales programadas en tu teléfono. Solo te llegan a ti, el arrendador; tus inquilinos nunca los reciben.",
        "El respaldo es un archivo que guardas donde tú decides. DevStackLabs nunca lo recibe.",
        "Cuando envías un recordatorio por WhatsApp o SMS, o llamas a un inquilino, Renta Pro abre la app que elijas (WhatsApp, Mensajes, Teléfono) con el mensaje listo. Renta Pro no envía mensajes ni hace llamadas por su cuenta, y no lee tus contactos.",
        "La app solo pide acceso a tus fotos para que elijas tu logo y adjuntes comprobantes de pago. Esas fotos se copian al espacio de la app en tu teléfono y nunca se suben a ningún lado.",
        "La compra única que desbloquea la app la procesa la tienda (App Store o Google Play); Renta Pro no recibe ni guarda tus datos de pago.",
        "No utilizamos analytics de terceros ni publicidad. No compartimos datos con terceros.",
      ],
    },
  },
};

export const legalSlugs = Object.keys(privacyPolicies);
