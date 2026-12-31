import { getLocalizedHref, type Locale } from "@/lib/i18n";

import priceData from "./prices.json";

export type ProductStatus = "live" | "beta" | "comingSoon";

type ProductLocaleContent = {
  /** Short label of who the app is for, shown under the name. */
  audience: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  problem: string;
  category: string;
  targetUsers: string[];
  keyFeatures: string[];
  screenshots: { title: string; caption: string; imagePath?: string }[];
  primaryCtaLabel: string;
  playStoreCtaLabel?: string;
  secondaryCtaLabel: string;
};

type ProductRecord = {
  slug: string;
  name: string;
  status: ProductStatus;
  techStack: string[];
  demoHref: string;
  /** Optional Google Play URL; shown as an extra primary CTA when set. */
  playStoreHref?: string;
  /** Optional path for secondary CTA (e.g. /products/obraclaro/soporte). Localized in getProducts. */
  secondaryCtaPath?: string;
  /** Optional app/product icon path (e.g. /obraclaro-icon.png). */
  iconPath?: string;
  content: Record<Locale, ProductLocaleContent>;
};

export type Product = {
  slug: string;
  name: string;
  status: ProductStatus;
  techStack: string[];
  demoHref: string;
  playStoreHref?: string;
  productHref: string;
  /** When set, secondary CTA links here instead of /contact. */
  secondaryCtaHref?: string;
  /** When set, shown on product card and detail page. */
  iconPath?: string;
  /** One-time unlock price per App Store country, from data/prices.json. */
  prices?: Record<string, string>;
} & ProductLocaleContent;

const productRecords: ProductRecord[] = [
  {
    slug: "obraclaro",
    name: "ObraClaro",
    status: "live",
    techStack: ["iOS", "Flutter"],
    demoHref: "https://apps.apple.com/app/obraclaro/id6760685801",
    secondaryCtaPath: "/products/obraclaro/soporte",
    iconPath: "/obraclaro-icon.png",
    content: {
      en: {
        audience: "For contractors and service businesses",
        tagline: "Quotes, estimates, and invoices as a PDF with your logo. Pay once, no subscription.",
        shortDescription:
          "Try it free with 3 documents, then pay once and it's yours for good: no subscription, no account. Quotes, estimates, and invoices for contractors, even offline on the job site. No ads.",
        overview:
          "ObraClaro is an app to create quotes, estimates, and invoices clearly and professionally. Built for contractors, small businesses, and service providers who need professional documents in minutes, without hassle.",
        problem:
          "Everything is stored locally on your device. You don't need internet to create or edit documents. Ideal for job sites, the field, or when there's no signal. No third-party analytics or advertising; we don't share data with third parties.",
        category: "Mobile app",
        targetUsers: [
          "Contractors, installers, technicians, remodelers",
          "Electricians, plumbers",
          "Any business that needs to quote and invoice clearly",
        ],
        keyFeatures: [
          "Create quotes, estimates, and invoices with multiple lines, quantities, units, and prices",
          "Manage clients from the same app",
          "Configure your business details, logo, and bank accounts",
          "Calculate subtotal, tax, and total automatically",
          "Export documents as PDF or image to share or print",
          "Save everything on your device and work offline",
          "Works in English, Spanish, French, and Portuguese, with US dollars, euros, pounds, reais, pesos, and more",
        ],
        screenshots: [
          { title: "Quote with every line clear", caption: "Quantities, units, and prices. Subtotal, tax, and total add up on their own.", imagePath: "/obraclaro/en/factura-editor.png" },
          { title: "A professional PDF with your logo", caption: "Share it on WhatsApp or by email, or print it, in seconds.", imagePath: "/obraclaro/en/factura-pdf.png" },
          { title: "Quotes, estimates, and invoices", caption: "Every document in one place, with its status at a glance.", imagePath: "/obraclaro/en/documentos.png" },
          { title: "Your clients, always with you", caption: "Add, edit, and search clients without leaving the quote.", imagePath: "/obraclaro/en/clientes.png" },
          { title: "Your business on every document", caption: "Logo, business details, and bank accounts, set up once.", imagePath: "/obraclaro/en/perfil-negocio.png" },
          { title: "Works offline, pay once", caption: "Everything stays on your phone. No subscription and no account.", imagePath: "/obraclaro/en/home.png" },
        ],
        primaryCtaLabel: "Download on App Store",
        secondaryCtaLabel: "Support",
      },
      es: {
        audience: "Para contratistas y negocios de servicio",
        tagline:
          "Cotiza y factura con documentos que cierran el trato, desde el celular y en minutos.",
        shortDescription:
          "Pruébala gratis con 3 documentos y después pagas una sola vez: sin suscripción ni cuenta. Cotizaciones, presupuestos y facturas en PDF para contratistas, aun sin internet en obra. Sin publicidad.",
        overview:
          "En obra no sobra tiempo para armar presupuestos en hojas sueltas ni pelear con formatos. ObraClaro concentra clientes, datos del negocio y documentos en una sola app para que armes cotizaciones, presupuestos y facturas con tu logo y cuentas bancarias, listos para mandar por WhatsApp o imprimir. Pensada para maestros, contratistas, electricistas, plomeros y cualquier negocio que cobra por trabajo bien explicado.",
        problem:
          "Tu información vive en tu dispositivo: puedes crear y editar sin depender de la señal (ideal en obra o en campo). Sin publicidad, sin analítica de terceros y sin compartir datos con terceros.",
        category: "App móvil",
        targetUsers: [
          "Contratistas, instaladores, técnicos, remodeladores",
          "Electricistas, plomeros",
          "Cualquier negocio que necesite cotizar y facturar con claridad",
        ],
        keyFeatures: [
          "Documentos con varias líneas, cantidades, unidades y precios: el cliente entiende qué paga y tú cobras con respaldo claro",
          "Clientes en un solo lugar: datos y contexto a mano para seguimiento y nuevas cotizaciones",
          "Identidad de negocio en cada PDF: logo, datos fiscales y cuentas bancarias configurados una vez",
          "Subtotal, impuestos y total calculados al instante: menos errores manuales y menos vueltas con el cliente",
          "Exporta en PDF o imagen para WhatsApp, correo o impresión: todo desde el teléfono",
          "Trabajo offline y almacenamiento local: sigues en obra aunque falle la red",
          "Disponible en español, inglés, francés y portugués, con pesos, dólares, euros, libras, reales y más monedas",
        ],
        screenshots: [
          { title: "Cotiza con cada concepto claro", caption: "Cantidades, unidades y precios. Subtotal, IVA y total se calculan solos.", imagePath: "/obraclaro/es/factura-editor.png" },
          { title: "Un PDF profesional con tu logo", caption: "Compártelo por WhatsApp o correo, o imprímelo, en segundos.", imagePath: "/obraclaro/es/factura-pdf.png" },
          { title: "Cotizaciones, presupuestos y facturas", caption: "Todos tus documentos en un solo lugar, con su estado a la vista.", imagePath: "/obraclaro/es/documentos.png" },
          { title: "Tus clientes siempre contigo", caption: "Alta, edición y búsqueda sin salir de la cotización.", imagePath: "/obraclaro/es/clientes.png" },
          { title: "Tu negocio en cada documento", caption: "Logo, datos del negocio y cuentas bancarias: los configuras una vez.", imagePath: "/obraclaro/es/perfil-negocio.png" },
          { title: "Sin internet y un solo pago", caption: "Todo se queda en tu celular. Sin suscripción y sin cuenta.", imagePath: "/obraclaro/es/home.png" },
        ],
        primaryCtaLabel: "Descargar en App Store",
        secondaryCtaLabel: "Soporte",
      },
    },
  },
  {
    slug: "tallerpro",
    name: "Taller Pro",
    status: "live",
    techStack: ["iOS", "Flutter"],
    demoHref: "https://apps.apple.com/app/taller-pro/id6776840314",
    // TODO: add once the Play Store listing is public (com.tallerpro.app returns 404 as of 2026-12-07):
    // playStoreHref: "https://play.google.com/store/apps/details?id=com.tallerpro.app",
    secondaryCtaPath: "/products/tallerpro/soporte",
    iconPath: "/tallerpro-icon.png",
    content: {
      en: {
        audience: "For auto repair shops and mechanics",
        tagline: "Quotes, repair estimates, and invoices with vehicle details. Pay once, no subscription.",
        shortDescription:
          "Try it free with 3 documents, then pay once and it's yours for good: no subscription, no account. Quotes, estimates, and invoices with vehicle details and WhatsApp updates, even offline.",
        overview:
          "Taller Pro is the app for quoting, estimating, and invoicing repair jobs from your iPhone or iPad. Add the plate, make, model, and mileage, list parts and labor, and tax and totals add up on their own. Track every job as in service, ready, or paid, let the customer know on WhatsApp when the car is in and when it is ready, and send a PDF with your logo and bank details. Made for repair shops, auto electricians, tire shops, parts stores, motorcycle shops, and mobile mechanics.",
        problem:
          "Everything is stored on your device: no internet and no account needed, so it works in the shop, on the road, or on a house call. No third-party analytics or advertising; we don't share data with third parties.",
        category: "Mobile app",
        targetUsers: [
          "Repair shops and auto electricians",
          "Tire shops, parts stores, and motorcycle shops",
          "Independent and mobile mechanics, body shops",
        ],
        keyFeatures: [
          "Service quotes, repair estimates, and invoices with parts, labor, quantities, and units",
          "Vehicle details on each document: plate, make and model, year, and mileage",
          "Every job tracked as in service, ready, or paid",
          "WhatsApp messages for the customer when the car is in and when it is ready",
          "PDF with your logo and bank details, with Share and Print buttons",
          "Subtotal, tax, and total calculated automatically",
          "Works offline in English, Spanish, French, and Portuguese, with US dollars, euros, pounds, reais, pesos, and more",
        ],
        screenshots: [
          { title: "Quotes with vehicle details", caption: "Plate, make, model, and mileage. Parts, labor, and tax add up on their own.", imagePath: "/tallerpro/en/vehiculo.png" },
          { title: "Update customers on WhatsApp", caption: "Let them know when the car is in and when it is ready to pick up.", imagePath: "/tallerpro/en/whatsapp.png" },
          { title: "A professional PDF with your logo", caption: "Share it or print it in seconds.", imagePath: "/tallerpro/en/factura-pdf.png" },
          { title: "Every job, at a glance", caption: "Quotes, estimates, and invoices: in service, ready, or paid.", imagePath: "/tallerpro/en/documentos.png" },
          { title: "Works offline", caption: "What you collected and what is still owed, as soon as you open it. No account.", imagePath: "/tallerpro/en/inicio.png" },
          { title: "Pay once, no subscription", caption: "Your logo and bank details on every document.", imagePath: "/tallerpro/en/perfil-taller.png" },
        ],
        primaryCtaLabel: "Download on App Store",
        playStoreCtaLabel: "Download on Google Play",
        secondaryCtaLabel: "Support",
      },
      es: {
        audience: "Para talleres mecánicos y de motos",
        tagline:
          "Cotiza, presupuesta y factura con los datos del vehículo. Un solo pago, sin suscripción.",
        shortDescription:
          "Pruébala gratis con 3 documentos y después pagas una sola vez: sin suscripción ni cuenta. Cotizaciones, presupuestos y facturas con datos del vehículo y avisos por WhatsApp, aun sin internet.",
        overview:
          "En el taller no sobra tiempo para armar cotizaciones en hojas sueltas. Con Taller Pro capturas placas, modelo y kilometraje, agregas refacciones y mano de obra, y el IVA y el total se calculan solos. Sigues cada trabajo (en servicio, listo o cobrado), avisas al cliente por WhatsApp cuando su auto ingresa y cuando está listo, y mandas un PDF con tu logo y tus cuentas bancarias. Pensada para talleres mecánicos, eléctricos, llanteras, refaccionarias, talleres de motos y mecánicos a domicilio.",
        problem:
          "Tu información vive en tu iPhone o iPad: no necesitas internet ni crear una cuenta, así que funciona en el taller, en la calle o a domicilio. Sin publicidad, sin analítica de terceros y sin compartir datos con terceros.",
        category: "App móvil",
        targetUsers: [
          "Talleres mecánicos y eléctricos automotrices",
          "Llanteras, refaccionarias y talleres de motos",
          "Mecánicos independientes, a domicilio y hojalatería",
        ],
        keyFeatures: [
          "Cotizaciones de servicio, presupuestos de reparación y facturas con refacciones, mano de obra, cantidades y unidades",
          "Datos del vehículo en cada documento: placas, marca y modelo, año y kilometraje",
          "Cada trabajo a la vista: en servicio, listo o cobrado",
          "Avisos al cliente por WhatsApp cuando su auto ingresa a revisión y cuando está listo",
          "PDF con tu logo y cuentas bancarias, con botones Compartir e Imprimir",
          "Subtotal, IVA y total calculados al instante, sin errores de cuenta",
          "Funciona sin internet, en español, inglés, francés y portugués, con pesos, dólares, euros, reales y más monedas",
        ],
        screenshots: [
          {
            title: "Cotiza con los datos del vehículo",
            caption: "Placas, modelo y kilometraje. Refacciones, mano de obra e IVA al instante.",
            imagePath: "/tallerpro/es/vehiculo.png",
          },
          {
            title: "Avisa al cliente por WhatsApp",
            caption: "Cuando el auto ingresa a revisión y cuando está listo para entrega.",
            imagePath: "/tallerpro/es/whatsapp.png",
          },
          {
            title: "Un PDF profesional con tu logo",
            caption: "Compártelo o imprímelo en segundos.",
            imagePath: "/tallerpro/es/factura-pdf.png",
          },
          {
            title: "Cada trabajo a la vista",
            caption: "Cotizaciones, presupuestos y facturas: en servicio, listo o cobrado.",
            imagePath: "/tallerpro/es/documentos.png",
          },
          {
            title: "Funciona sin internet",
            caption: "Lo cobrado y lo que te deben en cuanto abres la app. Sin cuentas.",
            imagePath: "/tallerpro/es/inicio.png",
          },
          {
            title: "Un solo pago, sin suscripción",
            caption: "Tu logo y tus cuentas bancarias en cada documento.",
            imagePath: "/tallerpro/es/perfil-taller.png",
          },
        ],
        primaryCtaLabel: "Descargar en App Store",
        playStoreCtaLabel: "Descargar en Google Play",
        secondaryCtaLabel: "Soporte",
      },
    },
  },
  {
    slug: "floreriapro",
    name: "Florería Pro",
    status: "live",
    techStack: ["iOS", "Flutter"],
    // TODO: add once the Play Store listing is published:
    // playStoreHref: "https://play.google.com/store/apps/details?id=com.floreriapro.app"
    // plus playStoreCtaLabel in both locales.
    demoHref: "https://apps.apple.com/app/florer%C3%ADa-pro/id6808008218",
    secondaryCtaPath: "/products/floreriapro/soporte",
    iconPath: "/floreriapro-icon.png",
    content: {
      en: {
        audience: "For flower shops and florists",
        tagline: "Arrangement quotes, event estimates, and invoices with order details. Pay once, no subscription.",
        shortDescription:
          "Try it free with 3 documents, then pay once and it's yours for good: no subscription, no account. Quotes, estimates, and invoices with order details, customer updates by text or WhatsApp, even offline.",
        overview:
          "Florería Pro is the app for quoting arrangements, estimating events, and invoicing from your iPhone or iPad. Add the occasion, recipient, delivery date, and place, list stems, arrangements, and delivery, and tax and totals add up on their own. Track every order as in preparation, ready, or paid, let the customer know by text or WhatsApp, and send a PDF with your logo and bank details. Made for neighborhood flower shops, independent florists, wedding and event florists, and sympathy work.",
        problem:
          "Everything is stored on your device: no internet and no account needed, so it works at the counter, at the venue, or on a delivery. No third-party analytics or advertising; we don't share data with third parties.",
        category: "Mobile app",
        targetUsers: [
          "Neighborhood flower shops and independent florists",
          "Wedding and event florists: weddings, quinceañeras, corporate orders",
          "Sympathy work, hospital deliveries, and home delivery",
        ],
        keyFeatures: [
          "Arrangement quotes, event estimates, and invoices with floral units: arrangement, bouquet, wreath, centerpiece, stem, dozen",
          "Order details on each document: occasion, recipient, delivery date, and place",
          "Every order tracked as in preparation, ready, or paid",
          "Customer updates by text message or WhatsApp in one tap",
          "Supply lists for Valentine's Day, Mother's Day, or your weekly buying",
          "PDF with your logo and bank details, with Share and Print buttons",
          "Works offline in English, Spanish, French, and Portuguese, with US dollars, euros, pounds, reais, pesos, and more",
        ],
        screenshots: [
          { title: "Quotes with order details", caption: "Occasion, recipient, delivery date, and place. Tax and total add up on their own.", imagePath: "/floreriapro/en/pedido.png" },
          { title: "A professional PDF with your logo", caption: "Text it, email it, or print it in seconds.", imagePath: "/floreriapro/en/cotizacion-pdf.png" },
          { title: "Text your customer when it's ready", caption: "One tap when the arrangement is being made and when it's ready, by text or WhatsApp.", imagePath: "/floreriapro/en/aviso.png" },
          { title: "Every order at a glance", caption: "Arrangements, events, and sympathy work: in preparation, ready, or paid.", imagePath: "/floreriapro/en/documentos.png" },
          { title: "Supply lists for every date", caption: "Plan your Valentine's Day buying and share the list in one tap.", imagePath: "/floreriapro/en/insumos.png" },
          { title: "Pay once, no subscription", caption: "Try it free with 3 documents. Works offline, no account needed.", imagePath: "/floreriapro/en/perfil.png" },
        ],
        primaryCtaLabel: "Download on App Store",
        secondaryCtaLabel: "Support",
      },
      es: {
        audience: "Para florerías y floristas",
        tagline:
          "Cotiza arreglos, presupuesta eventos y factura con los datos del pedido. Un solo pago, sin suscripción.",
        shortDescription:
          "Pruébala gratis con 3 documentos y después pagas una sola vez: sin suscripción ni cuenta. Cotizaciones, presupuestos y facturas con datos del pedido y avisos por WhatsApp, aun sin internet.",
        overview:
          "En la florería el pedido entra por teléfono, por WhatsApp o en el mostrador, y hay que cotizarlo mientras se atiende al siguiente cliente. Florería Pro te deja armar cotizaciones de arreglo, presupuestos de evento y facturas con la ocasión, el destinatario, la fecha y el lugar de entrega, desde tu iPhone o iPad. Sigue cada pedido en preparación, listo y cobrado, avisa al cliente por WhatsApp o SMS y manda un PDF con tu logo y tus cuentas bancarias. Pensada para florerías de barrio, floristas independientes, bodas, XV años y servicio funeral.",
        problem:
          "Tu información vive en tu dispositivo: sin internet y sin cuenta, funciona en el mostrador, en el salón del evento o en la entrega. Sin publicidad, sin analítica de terceros y sin compartir datos con terceros.",
        category: "App móvil",
        targetUsers: [
          "Florerías de barrio y floristas independientes",
          "Eventos: bodas, XV años y pedidos corporativos",
          "Servicio funeral, entregas a hospital y a domicilio",
        ],
        keyFeatures: [
          "Cotizaciones de arreglo, presupuestos de evento y facturas con unidades florales: arreglo, ramo, corona, centro, tallo, docena",
          "Datos del pedido en cada documento: ocasión, destinatario, fecha y lugar de entrega",
          "Cada pedido a la vista: en preparación, listo o cobrado",
          "Avisos al cliente por WhatsApp o SMS con un toque",
          "Listas de insumos para el 14 de febrero, el Día de las Madres o la compra semanal",
          "PDF con tu logo y cuentas bancarias, con botones para Compartir e Imprimir",
          "Funciona sin internet en español, inglés, francés y portugués, con pesos, dólares, euros, libras, reales y más monedas",
        ],
        screenshots: [
          { title: "Cotiza con los datos del pedido", caption: "Ocasión, destinatario, fecha y lugar de entrega. Subtotal, IVA y total al instante.", imagePath: "/floreriapro/es/pedido.png" },
          { title: "Un PDF profesional con tu logo", caption: "Mándalo por WhatsApp o imprímelo en segundos.", imagePath: "/floreriapro/es/cotizacion-pdf.png" },
          { title: "Avisa al cliente por WhatsApp", caption: "Cuando su arreglo está en preparación y cuando ya está listo, por WhatsApp o SMS.", imagePath: "/floreriapro/es/aviso.png" },
          { title: "Cada pedido a la vista", caption: "Arreglos, eventos y coronas: en preparación, listo o cobrado.", imagePath: "/floreriapro/es/documentos.png" },
          { title: "Lista de insumos para cada fecha", caption: "Arma la compra del 14 de febrero y compártela por WhatsApp.", imagePath: "/floreriapro/es/insumos.png" },
          { title: "Un solo pago, sin suscripción", caption: "Pruébala gratis con 3 documentos. Funciona sin internet y sin cuentas.", imagePath: "/floreriapro/es/perfil.png" },
        ],
        primaryCtaLabel: "Descargar en App Store",
        secondaryCtaLabel: "Soporte",
      },
    },
  },
  {
    slug: "banquetepro",
    name: "Banquete Pro",
    status: "live",
    techStack: ["iOS", "Flutter"],
    demoHref: "https://apps.apple.com/app/banquete-pro/id6844277485",
    secondaryCtaPath: "/products/banquetepro/soporte",
    iconPath: "/banquetepro-icon.png",
    content: {
      en: {
        audience: "For catering and event services",
        tagline: "Quote per guest, track the deposit, text your client when the event is booked. Pay once, no subscription.",
        shortDescription:
          "Try it free with 3 documents, then pay once and it's yours for good: no subscription, no account. Quotes, estimates, and invoices for catering and events, with per-guest pricing, deposit tracking, and client updates by text or WhatsApp, even offline.",
        overview:
          "In catering, the guest count changes until the last week and the deposit is what keeps the business going. Banquete Pro recalculates the whole quote when the number of guests changes, keeps the deposit and the balance due in plain sight on screen and in the PDF, and lists your events by date so you know what you have on Saturday and for how many people. Made for catering services, taquizas, banquet halls, and waiters who quote on their own.",
        problem:
          "Everything is stored locally on your device. You don't need internet to create or edit documents. Ideal for the venue, the kitchen, or a client visit. No third-party analytics or advertising; we don't share data with third parties.",
        category: "Mobile app",
        targetUsers: [
          "Catering, banquet, and taquiza services",
          "Banquet halls that sell packages",
          "Waiters, dessert tables, and drink bars that quote on their own",
        ],
        keyFeatures: [
          "Per-guest lines: change the number of guests and the whole quote recalculates",
          "Deposit and balance due: record what you received and keep the balance visible, also in the PDF",
          "Event calendar: events by date, with the total guests for the next 7 days",
          "Cost per guest: the number your client always asks for",
          "Client updates by text or WhatsApp in one tap: when the event is booked and when it was served, with the balance due",
          "Subtotal, tax, and total calculated automatically",
          "Export as PDF or image and work offline, in English, Spanish, French, and Portuguese, with US dollars, euros, pounds, reais, pesos, and more",
        ],
        screenshots: [
          { title: "Quotes with event details", caption: "Type, date, venue, and guests. Change the guest count and everything recalculates.", imagePath: "/banquetepro/en/cotizacion.png" },
          { title: "A professional PDF with your logo", caption: "With deposit and balance due. Text it, email it, or print it.", imagePath: "/banquetepro/en/cotizacion-pdf.png" },
          { title: "Text your client in one tap", caption: "Or use WhatsApp: when the event is booked and when it's served, with the balance due.", imagePath: "/banquetepro/en/aviso.png" },
          { title: "Every event at a glance", caption: "Upcoming, served, or collected.", imagePath: "/banquetepro/en/documentos.png" },
          { title: "Your event schedule", caption: "The next 7 days with the total guest count and each event's balance.", imagePath: "/banquetepro/en/agenda.png" },
          { title: "Pay once, no subscription", caption: "Try it free with 3 documents. Works offline, no account needed.", imagePath: "/banquetepro/en/perfil.png" },
        ],
        primaryCtaLabel: "Download on App Store",
        secondaryCtaLabel: "Support",
      },
      es: {
        audience: "Para banquetes y eventos",
        tagline: "Cotiza por invitado, cobra el anticipo y avisa al cliente por WhatsApp o SMS. Un solo pago, sin suscripción.",
        shortDescription:
          "Pruébala gratis con 3 documentos y después pagas una sola vez: sin suscripción ni cuenta. Cotizaciones, presupuestos y facturas para banquetes y eventos, con precio por invitado, anticipo y avisos por WhatsApp o SMS, aun sin internet.",
        overview:
          "En los banquetes el número de invitados cambia hasta la última semana y el anticipo es lo que sostiene el negocio. Banquete Pro recalcula todo el presupuesto cuando cambia el número de invitados, deja el anticipo y el saldo a la vista en pantalla y en el PDF, y ordena tus eventos por fecha para que sepas qué tienes el sábado y para cuántos. Pensada para servicios de banquetes, taquizas, catering, salones y meseros que cotizan por su cuenta.",
        problem:
          "Tu información vive en tu dispositivo: puedes crear y editar sin depender de la señal (ideal en el salón, en la cocina o en la visita al cliente). Sin publicidad, sin analítica de terceros y sin compartir datos con terceros.",
        category: "App móvil",
        targetUsers: [
          "Servicios de banquetes, taquizas y catering",
          "Salones que venden paquete",
          "Meseros, mesas de postres y barras de bebidas que cotizan por su cuenta",
        ],
        keyFeatures: [
          "Líneas por invitado: cambia el número de personas y todo el presupuesto se recalcula solo",
          "Anticipo y saldo: registra lo recibido y deja el saldo por pagar a la vista, también en el PDF",
          "Agenda de eventos: tus eventos por fecha, con la suma de invitados de los próximos 7 días",
          "Costo por invitado: el número que tu cliente siempre pregunta",
          "Avisos al cliente por WhatsApp o SMS con un toque: cuando su evento queda apartado y cuando se realizó, con el saldo pendiente",
          "Subtotal, IVA y total calculados al instante: menos errores y menos vueltas con el cliente",
          "Exporta en PDF o imagen y trabaja sin internet: WhatsApp, impresión o archivo, incluso en el salón",
        ],
        screenshots: [
          { title: "Cotiza con los datos del evento", caption: "Tipo, fecha, lugar e invitados. Cambia los invitados y todo se recalcula solo.", imagePath: "/banquetepro/es/cotizacion.png" },
          { title: "Un PDF profesional con tu logo", caption: "Con anticipo y saldo por pagar. Mándalo por WhatsApp o imprímelo.", imagePath: "/banquetepro/es/cotizacion-pdf.png" },
          { title: "Avisa al cliente por WhatsApp o SMS", caption: "Cuando su evento queda apartado y cuando se realizó, con el saldo pendiente.", imagePath: "/banquetepro/es/aviso.png" },
          { title: "Cada evento a la vista", caption: "Por realizar, realizado o cobrado.", imagePath: "/banquetepro/es/documentos.png" },
          { title: "Tu agenda de eventos", caption: "Los próximos 7 días con la suma de invitados y el saldo de cada evento.", imagePath: "/banquetepro/es/agenda.png" },
          { title: "Un solo pago, sin suscripción", caption: "Pruébala gratis con 3 documentos. Funciona sin internet y sin cuentas.", imagePath: "/banquetepro/es/perfil.png" },
        ],
        primaryCtaLabel: "Descargar en App Store",
        secondaryCtaLabel: "Soporte",
      },
    },
  },
  {
    slug: "climapro",
    name: "Clima Pro",
    status: "comingSoon",
    techStack: ["iOS", "Flutter"],
    // TODO: when the App Store listing is live, set demoHref, flip status to
    // "live" and add the app id to scripts/fetch-prices.mjs. Icon and
    // screenshots are the app's real ones (climaPro assets/branding and the
    // simulator captures with the demo shop "Climas del Valle").
    demoHref: "",
    secondaryCtaPath: "/products/climapro/soporte",
    iconPath: "/climapro-icon.png",
    content: {
      en: {
        audience: "For HVAC technicians",
        tagline: "Your units, your service calls, and your maintenance, in one place.",
        shortDescription:
          "Quotes, work orders, and invoices for air conditioning and refrigeration technicians, with each client's units, a technical report, and maintenance due dates. Works offline; your data stays on your phone. No ads.",
        overview:
          "An AC technician doesn't service clients, they service units: three mini-splits in one house, the commercial fridge in a store. Clima Pro keeps each client's units with their brand, capacity, refrigerant, and service history, adds your readings to the same PDF you charge with, and shows which units are due for maintenance so you know who to call. Made for independent mini-split technicians, installers, and small refrigeration shops.",
        problem:
          "Everything is stored locally on your device. You don't need internet to create or edit documents. Ideal on the roof, in the machine room, or at the client's home. No third-party analytics or advertising; we don't share data with third parties.",
        category: "Mobile app",
        targetUsers: [
          "Independent mini-split and air conditioning technicians",
          "Installers and small refrigeration shops",
          "Commercial refrigeration: store fridges and cold rooms",
        ],
        keyFeatures: [
          "Client units: brand, model, serial number, capacity, refrigerant, and service history",
          "Technical report: pressures, temperatures, amperage, and refrigerant charge, inside the PDF",
          "Maintenance: which units are due and who to notify, with the WhatsApp message ready",
          "Quotes, work orders, and invoices with lines, units, and tax",
          "Deposit and balance due, plus a schedule of service calls",
          "Export as PDF or image and work offline on your phone",
        ],
        screenshots: [
          { title: "Who is due for maintenance", caption: "Overdue and upcoming units, grouped by client, with the WhatsApp message ready.", imagePath: "/climapro/mantenimientos.png" },
          { title: "Your readings, per unit", caption: "Pressures, temperatures, amperage, and refrigerant charge for every visit.", imagePath: "/climapro/equipos-atendidos.png" },
          { title: "Technical report in the PDF", caption: "Your client sees what you did next to what you charge.", imagePath: "/climapro/reporte-pdf.png" },
          { title: "Every unit with its history", caption: "Brand, capacity, refrigerant, and every service call.", imagePath: "/climapro/ficha-equipo.png" },
          { title: "Deposit and balance", caption: "Take the installation deposit and know what is still owed.", imagePath: "/climapro/anticipo-saldo.png" },
        ],
        primaryCtaLabel: "Download on App Store",
        secondaryCtaLabel: "Support",
      },
      es: {
        audience: "Para técnicos de clima",
        tagline: "Tus equipos, tus servicios y tus mantenimientos, en un solo lugar.",
        shortDescription:
          "Cotizaciones, órdenes de servicio y facturas para técnicos de aire acondicionado y refrigeración, con los equipos de cada cliente, reporte técnico y mantenimientos. Funciona sin internet; tus datos quedan en tu celular. Sin publicidad.",
        overview:
          "Un técnico de clima no atiende clientes: atiende equipos. Tres minisplits en una casa, el refrigerador de una tienda. Clima Pro guarda los equipos de cada cliente con su marca, capacidad, refrigerante e historial de servicios, agrega tus mediciones al mismo PDF con el que cobras y te muestra a qué equipos ya les toca mantenimiento para que sepas a quién llamar. Pensada para técnicos independientes de minisplit, instaladores y pequeños talleres de refrigeración.",
        problem:
          "Tu información vive en tu dispositivo: puedes crear y editar sin depender de la señal (ideal en la azotea, en el cuarto de máquinas o en casa del cliente). Sin publicidad, sin analítica de terceros y sin compartir datos con terceros.",
        category: "App móvil",
        targetUsers: [
          "Técnicos independientes de minisplit y aire acondicionado",
          "Instaladores y pequeños talleres de refrigeración",
          "Refrigeración comercial: refrigeradores de tienda y cámaras frías",
        ],
        keyFeatures: [
          "Equipos de cada cliente: marca, modelo, número de serie, capacidad, refrigerante e historial de servicios",
          "Reporte técnico: presiones, temperaturas, amperaje y carga de gas, dentro del PDF",
          "Mantenimientos: qué equipos ya vencieron y a quién avisar, con el mensaje de WhatsApp listo",
          "Cotizaciones, órdenes de servicio y facturas con líneas, unidades e IVA",
          "Anticipo y saldo por pagar, y agenda de servicios",
          "Exporta en PDF o imagen y trabaja sin internet: WhatsApp, impresión o archivo, incluso en la azotea",
        ],
        screenshots: [
          { title: "¿A quién le toca mantenimiento?", caption: "Vencidos y próximos, agrupados por cliente, con el WhatsApp listo.", imagePath: "/climapro/mantenimientos.png" },
          { title: "Tus mediciones, por equipo", caption: "Presiones, temperaturas, amperaje y carga de gas de cada visita.", imagePath: "/climapro/equipos-atendidos.png" },
          { title: "Reporte técnico en el PDF", caption: "Tu cliente ve lo que hiciste junto con lo que cobras.", imagePath: "/climapro/reporte-pdf.png" },
          { title: "Cada equipo con su historial", caption: "Marca, capacidad, refrigerante y todos sus servicios.", imagePath: "/climapro/ficha-equipo.png" },
          { title: "Anticipo y saldo", caption: "Cobra el anticipo de la instalación y sabe cuánto falta.", imagePath: "/climapro/anticipo-saldo.png" },
        ],
        primaryCtaLabel: "Descargar en App Store",
        secondaryCtaLabel: "Soporte",
      },
    },
  },
  {
    slug: "esteticapro",
    name: "Estética Pro",
    status: "comingSoon",
    techStack: ["iOS", "Flutter"],
    // TODO: when the App Store listing is live, set demoHref, flip status to
    // "live" and add the app id to scripts/fetch-prices.mjs. Icon and
    // screenshots are the app's real ones (esteticaPro assets/branding and the
    // simulator captures with the demo salon "Estudio Magnolia").
    demoHref: "",
    secondaryCtaPath: "/products/esteticapro/soporte",
    iconPath: "/esteticapro-icon.png",
    content: {
      en: {
        audience: "For salons and barbershops",
        tagline: "Appointments, payments, and commissions for your salon, with no monthly fees.",
        shortDescription:
          "Appointments by stylist, sales receipts, client color formulas, and weekly commissions for salons, barbershops, and nail studios. Pay once. Works offline; your data stays on your phone. No ads.",
        overview:
          "A salon runs on appointments, not quotes. Estética Pro shows each stylist's day at a glance, turns an appointment into a receipt in one tap, keeps every client's color formulas and allergies, and adds up each stylist's commission for the week. Made for neighborhood salons, barbershops, and nail, lash, and brow studios. You pay once: no subscription.",
        problem:
          "Everything is stored locally on your device, including formulas and allergies. You don't need internet to book or charge. No third-party analytics or advertising; we don't share data with third parties.",
        category: "Mobile app",
        targetUsers: [
          "Neighborhood salons with one to six chairs",
          "Barbershops",
          "Nail, lash, and brow studios, and independent stylists",
        ],
        keyFeatures: [
          "Day view by stylist: every appointment, with overlap warnings",
          "Charge an appointment in one tap: the receipt comes with its services",
          "Client file: color formulas, allergies, and past visits",
          "Commissions by stylist for the week, fortnight, or month, ready to share",
          "Quotes with deposit for brides and packages",
          "WhatsApp confirmations and reminders, and it works offline",
        ],
        screenshots: [
          { title: "Each stylist's day", caption: "Every appointment by chair, at a glance.", imagePath: "/esteticapro/agenda.png" },
          { title: "Charge in one tap", caption: "The receipt comes with the booked services. Add products and done.", imagePath: "/esteticapro/cobrar.png" },
          { title: "Every client's formula", caption: "Allergies, formulas, and what was done last time.", imagePath: "/esteticapro/ficha.png" },
          { title: "Commissions add up", caption: "By week, fortnight, or month, with no sums by hand.", imagePath: "/esteticapro/comisiones.png" },
          { title: "Clear accounts with your team", caption: "Each receipt with its commission, ready to share.", imagePath: "/esteticapro/detalle-comisiones.png" },
        ],
        primaryCtaLabel: "Download on App Store",
        secondaryCtaLabel: "Support",
      },
      es: {
        audience: "Para salones y barberías",
        tagline: "Citas, cobros y comisiones de tu salón, sin mensualidades.",
        shortDescription:
          "Agenda por profesional, notas de venta, ficha de fórmulas de cada clienta y comisiones de la semana para salones, barberías y estudios de uñas. Un solo pago. Funciona sin internet; tus datos quedan en tu celular. Sin publicidad.",
        overview:
          "Un salón vive de citas, no de cotizaciones. Estética Pro te muestra el día de cada profesional de un vistazo, convierte la cita en nota con un toque, guarda la fórmula y las alergias de cada clienta y suma la comisión de cada estilista de la semana. Pensada para estéticas de barrio, barberías y estudios de uñas, pestañas y cejas. Pagas una vez: sin mensualidades.",
        problem:
          "Tu información vive en tu dispositivo, incluidas las fórmulas y alergias de tus clientas: puedes agendar y cobrar sin depender de la señal. Sin publicidad, sin analítica de terceros y sin compartir datos con terceros.",
        category: "App móvil",
        targetUsers: [
          "Estéticas de barrio de una a seis sillas",
          "Barberías",
          "Estudios de uñas, pestañas y cejas, y estilistas independientes",
        ],
        keyFeatures: [
          "Agenda del día por profesional: todas las citas, con aviso de empalmes",
          "Cobra la cita en un toque: la nota sale con sus servicios",
          "Ficha de cada clienta: fórmulas de color, alergias y visitas anteriores",
          "Comisiones por profesional de la semana, quincena o mes, listas para compartir",
          "Cotizaciones con anticipo para novias y paquetes",
          "Confirmaciones y recordatorios por WhatsApp, y funciona sin internet",
        ],
        screenshots: [
          { title: "La agenda de cada profesional", caption: "Todo el día de tu salón de un vistazo, por silla.", imagePath: "/esteticapro/agenda.png" },
          { title: "Cobra la cita en un toque", caption: "La nota sale con los servicios. Agrega productos y listo.", imagePath: "/esteticapro/cobrar.png" },
          { title: "La fórmula de cada clienta", caption: "Alergias, fórmulas y lo que se le hizo la última vez.", imagePath: "/esteticapro/ficha.png" },
          { title: "Las comisiones salen solas", caption: "Por semana, quincena o mes, sin hacer cuentas.", imagePath: "/esteticapro/comisiones.png" },
          { title: "Cuentas claras con tu equipo", caption: "Cada nota con su comisión, lista para compartir.", imagePath: "/esteticapro/detalle-comisiones.png" },
        ],
        primaryCtaLabel: "Descargar en App Store",
        secondaryCtaLabel: "Soporte",
      },
    },
  },
  {
    slug: "reposteriapro",
    name: "Repostería Pro",
    status: "comingSoon",
    techStack: ["iOS", "Flutter"],
    // TODO: when the App Store listing is live, set demoHref, flip status to
    // "live", add the app id to scripts/fetch-prices.mjs, and add the real
    // screenshots. The icon is a placeholder drawn to the spec in
    // reposteriaPro/REPOSTERIAPRO_BUILD_PROMPT.md: replace it with the app's.
    demoHref: "",
    secondaryCtaPath: "/products/reposteriapro/soporte",
    iconPath: "/reposteriapro-icon.png",
    content: {
      en: {
        audience: "For bakers and cake shops",
        tagline: "Cost your recipes, quote with margin, deliver on time.",
        shortDescription:
          "Recipe costing, custom orders, and deposits for home bakers and cake shops. Works offline; your data stays on your phone. No ads.",
        overview:
          "Most bakers don't know what their cake really costs, so they charge what the competition charges and lose money when butter goes up. Repostería Pro costs every recipe from what you paid for each ingredient, including base recipes like sponges and frostings, suggests a price with your margin, and shows which recipes change when an ingredient price changes. Orders carry flavor, filling, design notes, and a reference photo, and the production view tells you what to bake tomorrow and what to buy.",
        problem:
          "Everything is stored locally on your device, including your recipes and reference photos. You don't need internet to quote or take orders. No third-party analytics or advertising; we don't share data with third parties.",
        category: "Mobile app",
        targetUsers: [
          "Home bakers who work on order",
          "Neighborhood cake shops and dessert tables",
          "Cookie, cupcake, and gelatin makers",
        ],
        keyFeatures: [
          "Recipe costing with base recipes, overhead, and your labor",
          "Suggested price from your margin, with what you actually earn",
          "Change an ingredient price and see every recipe it affects",
          "Orders with flavor, filling, design notes, and a reference photo",
          "Tomorrow's production: what to bake and what to buy",
          "Deposit and balance due, WhatsApp messages, and it works offline",
        ],
        screenshots: [],
        primaryCtaLabel: "Download on App Store",
        secondaryCtaLabel: "Support",
      },
      es: {
        audience: "Para reposteras y pastelerías",
        tagline: "Costea tus recetas, cotiza con margen, entrega a tiempo.",
        shortDescription:
          "Costeo de recetas, pedidos por encargo y anticipos para reposteras y pastelerías. Funciona sin internet; tus datos quedan en tu celular. Sin publicidad.",
        overview:
          "La mayoría de las reposteras no sabe cuánto le cuesta su pastel, cobra lo que cobra la competencia y trabaja gratis cuando sube la mantequilla. Repostería Pro costea cada receta con lo que pagaste por cada ingrediente, incluidas las recetas base como panes y betunes, te sugiere un precio con tu margen y te muestra qué recetas cambian cuando sube un ingrediente. Los pedidos llevan sabor, relleno, notas de diseño y foto de referencia, y la producción te dice qué hornear mañana y qué comprar.",
        problem:
          "Tu información vive en tu dispositivo, incluidas tus recetas y fotos de referencia: puedes cotizar y tomar pedidos sin depender de la señal. Sin publicidad, sin analítica de terceros y sin compartir datos con terceros.",
        category: "App móvil",
        targetUsers: [
          "Reposteras en casa que trabajan por encargo",
          "Pastelerías de barrio y mesas de postres",
          "Galletas, cupcakes y gelatinas por pedido",
        ],
        keyFeatures: [
          "Costeo de recetas con recetas base, indirectos y tu mano de obra",
          "Precio sugerido con tu margen, y lo que de verdad ganas",
          "Cambia el precio de un ingrediente y ve todas las recetas que afecta",
          "Pedidos con sabor, relleno, notas de diseño y foto de referencia",
          "Producción de mañana: qué hornear y qué comprar",
          "Anticipo y saldo, mensajes de WhatsApp, y funciona sin internet",
        ],
        screenshots: [],
        primaryCtaLabel: "Descargar en App Store",
        secondaryCtaLabel: "Soporte",
      },
    },
  },
  {
    slug: "fumigacionpro",
    name: "Fumigación Pro",
    status: "comingSoon",
    techStack: ["iOS", "Flutter"],
    // TODO: when the App Store listing is live, set demoHref, flip status to
    // "live", add the app id to scripts/fetch-prices.mjs, and add the real
    // screenshots. The icon is a placeholder drawn to the spec in
    // fumigacionPro/FUMIGACIONPRO_BUILD_PROMPT.md: replace it with the app's.
    demoHref: "",
    secondaryCtaPath: "/products/fumigacionpro/soporte",
    iconPath: "/fumigacionpro-icon.png",
    content: {
      en: {
        audience: "For pest control businesses",
        tagline: "Service certificates, applied products, and billing for pest control.",
        shortDescription:
          "Quotes, work orders, service certificates, and invoices for pest control, with applied products and expiry dates. Works offline; your data stays on your phone. No ads.",
        overview:
          "Restaurants, schools, and clinics ask their pest control provider for a service certificate after every visit, and most providers still type it in a word processor. Fumigación Pro issues a numbered service certificate as a PDF on the spot, with the pests, treated areas, and every product applied with its active ingredient, registration, and dose. It shows which certificates are about to expire so you know who to call for the next service, and how much of each product you used this month.",
        problem:
          "Everything is stored locally on your device. You don't need internet to issue a certificate on site. No third-party analytics or advertising; we don't share data with third parties.",
        category: "Mobile app",
        targetUsers: [
          "Independent pest control technicians",
          "Small pest control companies",
          "Termite, sanitization, and bird control services",
        ],
        keyFeatures: [
          "Service certificate in PDF with its own number and expiry date",
          "Applied products with active ingredient, registration, dose, and area",
          "Certificates about to expire, with the WhatsApp message ready",
          "Product usage by month",
          "Quotes by square meter, work orders, and invoices with deposit",
          "Works offline, on site",
        ],
        screenshots: [],
        primaryCtaLabel: "Download on App Store",
        secondaryCtaLabel: "Support",
      },
      es: {
        audience: "Para control de plagas",
        tagline: "Constancias, productos aplicados y cobro de tus servicios de control de plagas.",
        shortDescription:
          "Cotizaciones, órdenes de servicio, constancias y facturas para control de plagas, con productos aplicados y vigencias. Funciona sin internet; tus datos quedan en tu celular. Sin publicidad.",
        overview:
          "Restaurantes, escuelas y consultorios le piden a su fumigador una constancia después de cada servicio, y la mayoría todavía la hace en Word. Fumigación Pro emite la constancia de servicio en PDF en el momento, con folio, plagas, áreas tratadas y cada producto aplicado con su ingrediente activo, registro y dosis. Te muestra qué constancias están por vencer para que sepas a quién llamar, y cuánto usaste de cada producto en el mes.",
        problem:
          "Tu información vive en tu dispositivo: puedes emitir la constancia en el lugar sin depender de la señal. Sin publicidad, sin analítica de terceros y sin compartir datos con terceros.",
        category: "App móvil",
        targetUsers: [
          "Fumigadores independientes",
          "Empresas pequeñas de control de plagas",
          "Control de termitas, sanitización y control de aves",
        ],
        keyFeatures: [
          "Constancia de servicio en PDF con folio propio y vigencia",
          "Productos aplicados con ingrediente activo, registro, dosis y área",
          "Constancias por vencer, con el mensaje de WhatsApp listo",
          "Consumo de productos por mes",
          "Cotizaciones por m², órdenes de servicio y facturas con anticipo",
          "Funciona sin internet, en el lugar del servicio",
        ],
        screenshots: [],
        primaryCtaLabel: "Descargar en App Store",
        secondaryCtaLabel: "Soporte",
      },
    },
  },
  {
    slug: "rentapro",
    name: "Renta Pro",
    status: "comingSoon",
    techStack: ["iOS", "Flutter"],
    // When the App Store listing is live: set demoHref, flip status to
    // "live" and add the app id to scripts/fetch-prices.mjs. Icon and
    // screenshots are the app's real ones (rentaPro assets/branding and the
    // simulator captures with the demo data).
    demoHref: "",
    secondaryCtaPath: "/products/rentapro/soporte",
    iconPath: "/rentapro-icon.png",
    content: {
      en: {
        audience: "For landlords",
        tagline: "Your rents up to date, without spreadsheets.",
        shortDescription:
          "Pay once, keep it forever: no subscription, no account. Track every rent, issue numbered receipts and see who owes you at a glance, even offline.",
        overview:
          "If you rent out a few apartments or a couple of retail spaces, you know the routine: a spreadsheet, a notebook, and WhatsApp chats to remember who paid. Renta Pro generates each month's rent on its own, applies every payment (including partial ones) to what's owed, and shows who is behind the moment you open it. Collect with a friendly message by text or WhatsApp that includes your bank details, issue a numbered receipt in PDF, and keep leases, rent increases, deposits, and move-out settlements in order. Made for small landlords with one to fifteen properties.",
        problem:
          "No internet and no account: your data and your tenants' data stay on your phone. Back them up to a file whenever you like and keep it wherever you choose. No third-party analytics or advertising; we don't share data with third parties.",
        category: "Mobile app",
        targetUsers: [
          "Landlords with one to fifteen apartments, houses, or rooms",
          "Owners of a few retail spaces or offices",
          "Family buildings managed by one person",
        ],
        keyFeatures: [
          "Back up to a file, with no account and no cloud",
          "A reminder the day each rent is due and when one becomes overdue",
          "A photo of the transfer or check attached to each payment",
          "Who owes you and how much, as soon as you open the app: collected this month, overdue and due this week",
          "Monthly rent charges created for you, with partial payments and credit",
          "Friendly reminders by text or WhatsApp with your bank details",
          "Call a tenant with one tap from the lease",
          "Numbered PDF rent receipts with the amount written out",
          "Leases, rent increases, renewals, and move-out settlements",
          "Expenses and a yearly report by property for your accountant (CSV and PDF)",
        ],
        screenshots: [
          { title: "Know who owes you at a glance", caption: "This month's rent, who is late and what is due next.", imagePath: "/rentapro/en/tablero.png" },
          { title: "Collect with a friendly message", caption: "By text or WhatsApp, with your bank details.", imagePath: "/rentapro/en/whatsapp.png" },
          { title: "Numbered receipts in one tap", caption: "PDF rent receipts with the amount written out.", imagePath: "/rentapro/en/recibo.png" },
          { title: "Partial payments, balance kept", caption: "Rent charges are created every month.", imagePath: "/rentapro/en/contrato.png" },
          { title: "No cloud: your data is yours", caption: "Back it up to a file and keep it anywhere.", imagePath: "/rentapro/en/respaldo.png" },
          { title: "Pay once. No subscription", caption: "A yearly report by property for your accountant.", imagePath: "/rentapro/en/reporte.png" },
        ],
        primaryCtaLabel: "Download on App Store",
        secondaryCtaLabel: "Support",
      },
      es: {
        audience: "Para quien renta inmuebles",
        tagline: "Tus rentas al corriente, sin hojas de cálculo.",
        shortDescription:
          "Pagas una sola vez y es tuya para siempre: sin mensualidades ni cuenta. Cobra tus rentas, emite recibos con folio y sabe quién te debe, aun sin internet.",
        overview:
          "Si rentas unos departamentos o un par de locales, conoces la rutina: una hoja de cálculo, una libreta y chats de WhatsApp para acordarte de quién pagó. Renta Pro genera sola la renta de cada mes, aplica cada pago (también los parciales) a lo que se debe y te muestra quién va atrasado en cuanto la abres. Cobra con un mensaje amable por WhatsApp o SMS con tus datos bancarios, entrega un recibo con folio en PDF y lleva en orden contratos, aumentos, depósitos y finiquitos. Pensada para caseros con uno a quince inmuebles.",
        problem:
          "Sin internet y sin cuenta: tus datos y los de tus inquilinos se quedan en tu teléfono. Respáldalos en un archivo cuando quieras y guárdalo donde prefieras. Sin publicidad, sin analítica de terceros y sin compartir datos con terceros.",
        category: "App móvil",
        targetUsers: [
          "Caseros con uno a quince departamentos, casas o cuartos",
          "Dueños de algunos locales u oficinas",
          "Edificios familiares que administra una sola persona",
        ],
        keyFeatures: [
          "Respaldo en un archivo, sin cuenta y sin nube",
          "Un aviso el día que vence cada renta y cuando una se atrasa",
          "La foto del comprobante de transferencia en cada pago",
          "Quién te debe y cuánto, en cuanto abres la app: cobrado del mes, atrasados y lo que vence esta semana",
          "Rentas que se generan solas cada mes, con pagos parciales y saldo a favor",
          "Cobro con un mensaje amable por WhatsApp o SMS con tus datos bancarios",
          "Llama a tu inquilino con un toque desde el contrato",
          "Recibos con folio y cantidad con letra en PDF",
          "Contratos, aumentos de renta, vencimientos y finiquitos",
          "Gastos y reporte anual por inmueble para tu contador (CSV y PDF)",
        ],
        screenshots: [
          { title: "Sabe quién te debe al abrir la app", caption: "Cobrado del mes, atrasados y lo que vence esta semana.", imagePath: "/rentapro/es/tablero.png" },
          { title: "Cobra con un mensaje amable", caption: "Por WhatsApp o SMS, con tus datos bancarios.", imagePath: "/rentapro/es/whatsapp.png" },
          { title: "Recibos con folio en un toque", caption: "En PDF, con la cantidad con letra y tu logo.", imagePath: "/rentapro/es/recibo.png" },
          { title: "Pagos parciales, saldo al día", caption: "Las rentas se generan solas cada mes.", imagePath: "/rentapro/es/contrato.png" },
          { title: "Sin nube: tus datos son tuyos", caption: "Respáldalos en un archivo y guárdalo donde quieras.", imagePath: "/rentapro/es/respaldo.png" },
          { title: "Pagas una vez. Sin mensualidades", caption: "Reporte anual por inmueble para tu contador.", imagePath: "/rentapro/es/reporte.png" },
        ],
        primaryCtaLabel: "Descargar en App Store",
        secondaryCtaLabel: "Soporte",
      },
    },
  },
];

export function getProducts(locale: Locale): Product[] {
  return productRecords.map((product) => ({
    slug: product.slug,
    name: product.name,
    status: product.status,
    techStack: product.techStack,
    demoHref: product.demoHref,
    playStoreHref: product.playStoreHref,
    productHref: getLocalizedHref(locale, `/products/${product.slug}`),
    secondaryCtaHref: product.secondaryCtaPath
      ? getLocalizedHref(locale, product.secondaryCtaPath)
      : undefined,
    iconPath: product.iconPath,
    prices: (priceData.prices as Record<string, Record<string, string>>)[product.slug],
    ...product.content[locale],
  }));
}

export function getProductBySlug(locale: Locale, slug: string) {
  return getProducts(locale).find((product) => product.slug === slug);
}

export function getAllProductSlugs() {
  return productRecords.map((product) => product.slug);
}
