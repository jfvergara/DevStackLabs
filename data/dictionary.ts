import { contactEmail } from "@/lib/site";
import { defaultLocale, type Locale } from "@/lib/i18n";

type TitledText = { title: string; description: string };

export type Dictionary = {
  site: {
    title: string;
    description: string;
    nav: { href: string; label: string }[];
    contactEmail: string;
    contactCta: string;
    skipToContent: string;
    switchLanguageLabel: string;
    otherLanguageName: string;
    openNavigationLabel: string;
    closeNavigationLabel: string;
    footerTagline: string;
    footerProducts: string;
    footerCompany: string;
    footerContact: string;
    footerRights: string;
  };
  ui: {
    viewDetails: string;
    appStore: string;
    googlePlay: string;
    comingSoon: string;
    support: string;
    privacy: string;
    oneTimePayment: string;
    oneTimeTitle: string;
    noSubscription: string;
    priceIn: string;
    priceFallback: string;
  };
  home: {
    heroTitle: string;
    heroDescription: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroHighlights: string[];
    pricingTitle: string;
    pricingDescription: string;
    pricingPoints: string[];
    productsTitle: string;
    productsDescription: string;
    principlesTitle: string;
    principles: TitledText[];
    servicesTitle: string;
    servicesDescription: string;
    servicesCta: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    lead: string;
    paragraphs: string[];
    principlesTitle: string;
    principles: TitledText[];
    ctaTitle: string;
    ctaDescription: string;
    ctaLabel: string;
  };
  servicesPage: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    description: string;
    services: TitledText[];
    proofTitle: string;
    proofDescription: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaLabel: string;
  };
  productsPage: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    description: string;
  };
  productDetail: {
    audienceTitle: string;
    featuresTitle: string;
    privacyTitle: string;
    screenshotsTitle: string;
    downloadTitle: string;
    downloadDescription: string;
    comingSoonTitle: string;
    comingSoonDescription: string;
    notifyMe: string;
    notifySubject: string;
    priceDetail: string;
    pricingTitle: string;
    pricingCompare: string;
    pricingPoints: string[];
    faqTitle: string;
    faq: { question: string; answer: string }[];
    helpTitle: string;
    notFoundTitle: string;
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    description: string;
    emailLabel: string;
    emailNote: string;
    supportTitle: string;
    supportDescription: string;
    form: {
      name: string;
      email: string;
      message: string;
      placeholders: { name: string; email: string; message: string };
      submit: string;
      success: string;
      mailSubject: string;
      errors: {
        name: string;
        emailRequired: string;
        emailInvalid: string;
        messageRequired: string;
      };
    };
  };
  legal: {
    supportTitle: string;
    supportDescription: string;
    supportCta: string;
    privacyTitle: string;
    updated: string;
    contactPrompt: string;
    backTo: string;
  };
  notFound: {
    title: string;
    description: string;
    homeLabel: string;
    productsLabel: string;
  };
};

const dictionaries: Record<Locale, Dictionary> = {
  en: {
    site: {
      title: "DevStack Labs | Simple software for real businesses",
      description:
        "DevStack Labs builds apps to quote, estimate, and invoice from your phone, and custom software for companies.",
      nav: [
        { href: "/products", label: "Products" },
        { href: "/services", label: "Services" },
        { href: "/about", label: "About" },
      ],
      contactEmail,
      contactCta: "Contact",
      skipToContent: "Skip to content",
      switchLanguageLabel: "Ver en español",
      otherLanguageName: "Español",
      openNavigationLabel: "Open menu",
      closeNavigationLabel: "Close menu",
      footerTagline:
        "Simple software for contractors, workshops, and small businesses.",
      footerProducts: "Products",
      footerCompany: "Company",
      footerContact: "Contact",
      footerRights: "All rights reserved.",
    },
    ui: {
      viewDetails: "View details",
      appStore: "Download on the App Store",
      googlePlay: "Get it on Google Play",
      comingSoon: "Coming soon",
      support: "Support",
      privacy: "Privacy",
      oneTimePayment: "one-time payment",
      oneTimeTitle: "One-time payment",
      noSubscription: "no subscription",
      priceIn: "App Store price in {country}.",
      priceFallback: "See the price in your currency on the App Store.",
    },
    home: {
      heroTitle: "Simple software for real businesses.",
      heroDescription:
        "Apps to quote, estimate, and invoice from your phone, made for contractors, auto shops, flower shops, caterers, HVAC technicians, salons, bakers, and pest control. You pay once and that's it: no subscriptions, no monthly fees.",
      heroPrimaryCta: "See our apps",
      heroSecondaryCta: "Talk about your project",
      heroHighlights: ["One-time payment", "No subscriptions", "Try it free"],
      pricingTitle: "Pay once. No subscriptions.",
      pricingDescription:
        "Most business apps charge you every month, whether you use them or not. Ours don't. Try the app with 3 free documents, and if it works for you, unlock it with a single payment.",
      pricingPoints: [
        "No monthly fees or annual renewals",
        "No automatic charges to your card",
        "Unlimited documents after you unlock it",
      ],
      productsTitle: "Our apps",
      productsDescription:
        "Each app is built for one trade, with the words and details that trade uses every day.",
      principlesTitle: "How we build them",
      principles: [
        {
          title: "Works offline",
          description:
            "Quote on the job site, in the shop, or on a delivery, even without signal.",
        },
        {
          title: "Your data stays on your phone",
          description:
            "No accounts to create and nothing sent to outside servers.",
        },
        {
          title: "No ads",
          description:
            "No advertising and no third-party analytics. The app is for working.",
        },
      ],
      servicesTitle: "Need custom software?",
      servicesDescription:
        "We build mobile apps, web systems, and automations for companies, with the same care we put into our own products.",
      servicesCta: "See services",
    },
    about: {
      metaTitle: "About",
      metaDescription:
        "DevStack Labs is a software studio that builds its own apps for the trades and custom software for companies.",
      title: "About DevStack Labs",
      lead: "We are a software studio. We design, build, and publish our own apps, and we build custom software for other companies.",
      paragraphs: [
        "We started with the trades: contractors, auto shops, flower shops, and caterers that still quote on paper or in spreadsheets. For them we built ObraClaro, Taller Pro, Florería Pro, and Banquete Pro, and next come Clima Pro, Estética Pro, Repostería Pro, and Fumigación Pro: apps that turn a quote into a clear, professional document in minutes.",
        "Publishing our own products keeps us honest. We know what it takes to ship an app, get it through store review, and support the people who use it every day. We bring that same experience to client projects.",
      ],
      principlesTitle: "What guides our work",
      principles: [
        {
          title: "Simple first",
          description:
            "Every screen does one job. If something can be removed, we remove it.",
        },
        {
          title: "Made for where the work happens",
          description:
            "On the job site, at the counter, or in the shop, with or without signal.",
        },
        {
          title: "Your data is yours",
          description:
            "We collect only what is needed and we never sell or share it.",
        },
      ],
      ctaTitle: "Let's talk",
      ctaDescription:
        "Tell us what you need and we will reply with concrete next steps.",
      ctaLabel: "Contact us",
    },
    servicesPage: {
      metaTitle: "Services",
      metaDescription:
        "Custom mobile apps, web systems, integrations, and process automation by DevStack Labs.",
      title: "Services",
      description:
        "We build software for companies that need something made for how they actually work.",
      services: [
        {
          title: "Mobile apps",
          description:
            "iOS and Android apps that work in the field, with or without signal. It is what we do for our own products.",
        },
        {
          title: "Web apps and SaaS",
          description:
            "Browser-based systems for your team or your customers: portals, dashboards, and subscription products.",
        },
        {
          title: "Backend, APIs, and integrations",
          description:
            "We connect the tools you already use and keep your data in sync and secure.",
        },
        {
          title: "Process automation",
          description:
            "We take away repetitive work: spreadsheets, approvals, and reports that are still done by hand.",
        },
      ],
      proofTitle: "We build our own products too",
      proofDescription:
        "ObraClaro, Taller Pro, and Florería Pro are live on the App Store. They show how we work: simple, reliable, and built for daily use.",
      ctaTitle: "Have a project in mind?",
      ctaDescription:
        "Tell us what you need to solve. We reply with a clear proposal and a realistic timeline.",
      ctaLabel: "Contact us",
    },
    productsPage: {
      metaTitle: "Products",
      metaDescription:
        "Mobile apps by DevStack Labs: quotes, estimates, and invoices for trades and small businesses.",
      title: "Products",
      description:
        "Apps to quote, estimate, and invoice from your phone. Each one is made for a specific trade.",
    },
    productDetail: {
      audienceTitle: "Who it is for",
      featuresTitle: "What you can do",
      privacyTitle: "Your information stays with you",
      screenshotsTitle: "Inside the app",
      downloadTitle: "Download {name}",
      downloadDescription:
        "Try it free. If it works for you, you pay once.",
      comingSoonTitle: "{name} is coming soon to the App Store",
      comingSoonDescription: "Write to us and we will let you know the day it is available.",
      notifyMe: "Notify me",
      notifySubject: "Let me know when {name} is available",
      priceDetail: "Your first 3 documents are free. Then you pay once and it's yours for good.",
      pricingTitle: "One price, paid once",
      pricingCompare:
        "A subscription is paid 12 times a year, whether you use the app or not. With {name} you pay once and that's it.",
      pricingPoints: [
        "Download it and create your first 3 documents for free",
        "Unlock it with a single payment",
        "No subscription, no renewals, no hidden fees",
      ],
      faqTitle: "Frequently asked questions",
      faq: [
        {
          question: "Do I have to pay every month?",
          answer:
            "No. {name} has no subscription. You pay once and you can create as many documents as you need.",
        },
        {
          question: "Can I try it before paying?",
          answer:
            "Yes. Download it for free and create your first 3 documents without paying. If it works for you, unlock it from inside the app.",
        },
        {
          question: "What if I change phones?",
          answer:
            "Your purchase is tied to your Apple account. On the new phone, open the app and tap \"Recuperar desbloqueo\" to restore it at no cost.",
        },
        {
          question: "Are there ads or extra charges?",
          answer:
            "No. No advertising, no automatic renewals, and no extra charges.",
        },
      ],
      helpTitle: "Questions about the app?",
      notFoundTitle: "Product not found",
    },
    contact: {
      metaTitle: "Contact",
      metaDescription:
        "Contact DevStack Labs about a software project or for help with one of our apps.",
      title: "Contact",
      description:
        "Tell us about your project or your question and we will get back to you.",
      emailLabel: "Email",
      emailNote: "You can also write to us directly.",
      supportTitle: "Using one of our apps?",
      supportDescription:
        "Include the app name and, if you can, a screenshot of the problem.",
      form: {
        name: "Name",
        email: "Email",
        message: "Message",
        placeholders: {
          name: "Your name",
          email: "you@company.com",
          message: "How can we help?",
        },
        submit: "Send message",
        success: "Your email app will open. Send the message to reach us.",
        mailSubject: "Contact from DevStack Labs website",
        errors: {
          name: "Please enter your name.",
          emailRequired: "Please enter your email.",
          emailInvalid: "Please enter a valid email.",
          messageRequired: "Please write a message.",
        },
      },
    },
    legal: {
      supportTitle: "{name} support",
      supportDescription:
        "For questions or issues with {name}, email us and we'll get back to you as soon as possible.",
      supportCta: "Email support",
      privacyTitle: "{name} privacy policy",
      updated: "Last updated:",
      contactPrompt: "If you have questions, contact us at:",
      backTo: "Back to {name}",
    },
    notFound: {
      title: "We couldn't find this page.",
      description: "The link may be outdated or the page may have moved.",
      homeLabel: "Go to home",
      productsLabel: "See products",
    },
  },
  es: {
    site: {
      title: "DevStack Labs | Software sencillo para negocios reales",
      description:
        "DevStack Labs hace apps para cotizar, presupuestar y facturar desde el celular, y software a la medida para empresas.",
      nav: [
        { href: "/products", label: "Productos" },
        { href: "/services", label: "Servicios" },
        { href: "/about", label: "Nosotros" },
      ],
      contactEmail,
      contactCta: "Contacto",
      skipToContent: "Saltar al contenido",
      switchLanguageLabel: "View in English",
      otherLanguageName: "English",
      openNavigationLabel: "Abrir menú",
      closeNavigationLabel: "Cerrar menú",
      footerTagline:
        "Software sencillo para contratistas, talleres y pequeños negocios.",
      footerProducts: "Productos",
      footerCompany: "Empresa",
      footerContact: "Contacto",
      footerRights: "Todos los derechos reservados.",
    },
    ui: {
      viewDetails: "Ver detalles",
      appStore: "Descargar en App Store",
      googlePlay: "Disponible en Google Play",
      comingSoon: "Próximamente",
      support: "Soporte",
      privacy: "Privacidad",
      oneTimePayment: "pago único",
      oneTimeTitle: "Pago único",
      noSubscription: "sin suscripción",
      priceIn: "Precio de la App Store en {country}.",
      priceFallback: "Ve el precio en tu moneda en la App Store.",
    },
    home: {
      heroTitle: "Software sencillo para negocios reales.",
      heroDescription:
        "Apps para cotizar, presupuestar y facturar desde el celular, pensadas para contratistas, talleres, florerías, banquetes, técnicos de clima, salones de belleza, reposteras y control de plagas. Pagas una sola vez y listo: sin suscripciones ni mensualidades.",
      heroPrimaryCta: "Ver nuestras apps",
      heroSecondaryCta: "Hablemos de tu proyecto",
      heroHighlights: ["Un solo pago", "Sin suscripciones", "Prueba gratis"],
      pricingTitle: "Pagas una vez. Sin suscripciones.",
      pricingDescription:
        "Muchas apps para negocio te cobran cada mes, las uses o no. Las nuestras no. Prueba la app con 3 documentos gratis y, si te sirve, la desbloqueas con un solo pago.",
      pricingPoints: [
        "Sin mensualidades ni renovaciones anuales",
        "Sin cargos automáticos a tu tarjeta",
        "Documentos ilimitados después de desbloquearla",
      ],
      productsTitle: "Nuestras apps",
      productsDescription:
        "Cada app está hecha para un oficio, con las palabras y los datos que ese oficio usa todos los días.",
      principlesTitle: "Cómo las hacemos",
      principles: [
        {
          title: "Funcionan sin internet",
          description:
            "Cotiza en la obra, en el taller o en una entrega, aunque no haya señal.",
        },
        {
          title: "Tus datos se quedan en tu celular",
          description:
            "Sin cuentas que crear y sin enviar tu información a servidores externos.",
        },
        {
          title: "Sin publicidad",
          description:
            "Sin anuncios ni analítica de terceros. La app es para trabajar.",
        },
      ],
      servicesTitle: "¿Necesitas software a la medida?",
      servicesDescription:
        "Desarrollamos apps móviles, sistemas web y automatizaciones para empresas, con el mismo cuidado que ponemos en nuestros productos.",
      servicesCta: "Ver servicios",
    },
    about: {
      metaTitle: "Nosotros",
      metaDescription:
        "DevStack Labs es un estudio de software que hace sus propias apps para oficios y software a la medida para empresas.",
      title: "Sobre DevStack Labs",
      lead: "Somos un estudio de software. Diseñamos, construimos y publicamos nuestras propias apps, y desarrollamos software a la medida para otras empresas.",
      paragraphs: [
        "Empezamos por los oficios: contratistas, talleres, florerías y banquetes que todavía cotizan en papel o en hojas de cálculo. Para ellos hicimos ObraClaro, Taller Pro, Florería Pro y Banquete Pro, y vienen Clima Pro, Estética Pro, Repostería Pro y Fumigación Pro: apps que convierten una cotización en un documento claro y profesional en minutos.",
        "Publicar nuestros propios productos nos obliga a hacer las cosas bien. Sabemos lo que cuesta lanzar una app, pasar la revisión de las tiendas y dar soporte a quien la usa todos los días. Esa misma experiencia la llevamos a los proyectos de nuestros clientes.",
      ],
      principlesTitle: "Lo que guía nuestro trabajo",
      principles: [
        {
          title: "Primero, lo simple",
          description:
            "Cada pantalla hace una sola cosa. Si algo se puede quitar, lo quitamos.",
        },
        {
          title: "Hecho para donde está el trabajo",
          description:
            "En la obra, en el mostrador o en el taller, con o sin señal.",
        },
        {
          title: "Tus datos son tuyos",
          description:
            "Pedimos solo lo necesario y nunca lo vendemos ni lo compartimos.",
        },
      ],
      ctaTitle: "Hablemos",
      ctaDescription:
        "Cuéntanos qué necesitas y te respondemos con pasos concretos.",
      ctaLabel: "Escríbenos",
    },
    servicesPage: {
      metaTitle: "Servicios",
      metaDescription:
        "Apps móviles, sistemas web, integraciones y automatización de procesos a la medida, por DevStack Labs.",
      title: "Servicios",
      description:
        "Desarrollamos software para empresas que necesitan algo hecho a la medida de cómo trabajan.",
      services: [
        {
          title: "Apps móviles",
          description:
            "Apps para iOS y Android que funcionan en campo, con o sin señal. Es lo que hacemos con nuestros propios productos.",
        },
        {
          title: "Aplicaciones web y SaaS",
          description:
            "Sistemas en el navegador para tu equipo o tus clientes: portales, paneles y productos por suscripción.",
        },
        {
          title: "Backend, APIs e integraciones",
          description:
            "Conectamos las herramientas que ya usas y mantenemos tus datos sincronizados y seguros.",
        },
        {
          title: "Automatización de procesos",
          description:
            "Quitamos el trabajo repetitivo: hojas de cálculo, aprobaciones y reportes que hoy se hacen a mano.",
        },
      ],
      proofTitle: "También hacemos nuestros propios productos",
      proofDescription:
        "ObraClaro, Taller Pro y Florería Pro ya están en la App Store. Muestran cómo trabajamos: simple, confiable y hecho para usarse todos los días.",
      ctaTitle: "¿Tienes un proyecto en mente?",
      ctaDescription:
        "Cuéntanos qué necesitas resolver. Te respondemos con una propuesta clara y tiempos realistas.",
      ctaLabel: "Escríbenos",
    },
    productsPage: {
      metaTitle: "Productos",
      metaDescription:
        "Apps móviles de DevStack Labs: cotizaciones, presupuestos y facturas para oficios y pequeños negocios.",
      title: "Productos",
      description:
        "Apps para cotizar, presupuestar y facturar desde el celular. Cada una está hecha para un oficio.",
    },
    productDetail: {
      audienceTitle: "Para quién es",
      featuresTitle: "Qué puedes hacer",
      privacyTitle: "Tu información se queda contigo",
      screenshotsTitle: "Así se ve la app",
      downloadTitle: "Descarga {name}",
      downloadDescription:
        "Pruébala gratis. Si te sirve, pagas una sola vez.",
      comingSoonTitle: "{name} llega pronto a la App Store",
      comingSoonDescription: "Escríbenos y te avisamos el día que esté disponible.",
      notifyMe: "Avísame",
      notifySubject: "Avísenme cuando {name} esté disponible",
      priceDetail: "Tus primeros 3 documentos son gratis. Después pagas una sola vez y es tuya para siempre.",
      pricingTitle: "Un precio, una sola vez",
      pricingCompare:
        "Una suscripción se paga 12 veces al año, uses la app o no. Con {name} pagas una sola vez y listo.",
      pricingPoints: [
        "Descárgala y crea tus primeros 3 documentos gratis",
        "Desbloquéala con un solo pago",
        "Sin suscripción, sin renovaciones y sin cargos escondidos",
      ],
      faqTitle: "Preguntas frecuentes",
      faq: [
        {
          question: "¿Tengo que pagar cada mes?",
          answer:
            "No. {name} no tiene suscripción. Pagas una sola vez y puedes crear todos los documentos que necesites.",
        },
        {
          question: "¿Puedo probarla antes de pagar?",
          answer:
            "Sí. Descárgala gratis y crea tus primeros 3 documentos sin pagar. Si te sirve, la desbloqueas desde la misma app.",
        },
        {
          question: "¿Qué pasa si cambio de celular?",
          answer:
            "Tu compra queda ligada a tu cuenta de Apple. En el celular nuevo, abre la app y toca «Recuperar desbloqueo» para recuperarla sin volver a pagar.",
        },
        {
          question: "¿Tiene anuncios o cobros extra?",
          answer:
            "No. Sin publicidad, sin renovaciones automáticas y sin cargos adicionales.",
        },
      ],
      helpTitle: "¿Dudas sobre la app?",
      notFoundTitle: "Producto no encontrado",
    },
    contact: {
      metaTitle: "Contacto",
      metaDescription:
        "Contacta a DevStack Labs para un proyecto de software o para ayuda con una de nuestras apps.",
      title: "Contacto",
      description:
        "Cuéntanos sobre tu proyecto o tu duda y te responderemos.",
      emailLabel: "Correo",
      emailNote: "También puedes escribirnos directamente.",
      supportTitle: "¿Usas una de nuestras apps?",
      supportDescription:
        "Incluye el nombre de la app y, si puedes, una captura de pantalla del problema.",
      form: {
        name: "Nombre",
        email: "Correo",
        message: "Mensaje",
        placeholders: {
          name: "Tu nombre",
          email: "tu@empresa.com",
          message: "¿En qué podemos ayudarte?",
        },
        submit: "Enviar mensaje",
        success:
          "Se abrirá tu app de correo. Envía el mensaje para contactarnos.",
        mailSubject: "Contacto desde el sitio de DevStack Labs",
        errors: {
          name: "Escribe tu nombre.",
          emailRequired: "Escribe tu correo.",
          emailInvalid: "Escribe un correo válido.",
          messageRequired: "Escribe un mensaje.",
        },
      },
    },
    legal: {
      supportTitle: "Soporte de {name}",
      supportDescription:
        "Para dudas o problemas con {name}, escríbenos y te responderemos lo antes posible.",
      supportCta: "Escribir a soporte",
      privacyTitle: "Política de privacidad de {name}",
      updated: "Última actualización:",
      contactPrompt: "Si tienes dudas, escríbenos a:",
      backTo: "Volver a {name}",
    },
    notFound: {
      title: "No encontramos esta página.",
      description:
        "El enlace puede estar desactualizado o la página pudo haberse movido.",
      homeLabel: "Ir al inicio",
      productsLabel: "Ver productos",
    },
  },
};

export function getDictionary(locale: Locale = defaultLocale) {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

/** Replaces {name}-style placeholders in dictionary strings. */
export function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}
