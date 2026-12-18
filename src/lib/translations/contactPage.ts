import type { Locale } from "@/lib/i18n";

export interface ContactPageTranslations {
  ariaLabel: string;
  introText: string;
  subtitle: string;
  locationsSummary: string;
  formTitle: string;
  formSubtitle: string;
  firstName: string;
  lastName: string;
  company: string;
  emailPlaceholder: string;
  emailAria: string;
  phone: string;
  messagePlaceholder: string;
  messageAria: string;
  submitBtn: string;
  errorRequired: string;
  errorEmail: string;
  errorSubmit: string;
  successTitle: string;
  successPrefix: string;
  sendAnother: string;
  mailSubjectPrefix: string;
  map: {
    ariaLabel: string;
    imgAriaLabel: string;
    officeSuffix: string;
    openInMaps: string;
    countries: Record<string, string>;
  };
}

export const CONTACT_PAGE_TRANSLATIONS: Record<Locale, ContactPageTranslations> = {
  en: {
    ariaLabel: "Contact Roacs Corporation",
    introText:
      "Let's build something resilient together. Reach out to our global engineering hubs for architecture reviews, custom software, or AI integration.",
    subtitle: "Enterprise Software & AI Engineering",
    locationsSummary: "USA · India · Chile · Réunion",
    formTitle: "Contact Us",
    formSubtitle:
      "Tell us about your project, timeline, or technical goals and our engineering team will get back to you within 24 hours.",
    firstName: "First Name",
    lastName: "Last Name",
    company: "Company Name",
    emailPlaceholder: "you@company.com",
    emailAria: "Email Address",
    phone: "Phone",
    messagePlaceholder: "What's up? Tell us about your project...",
    messageAria: "Message",
    submitBtn: "SEND MESSAGE",
    errorRequired: "Please fill in your first name, email, and message.",
    errorEmail: "Please provide a valid email address.",
    errorSubmit: "Unable to send your message. Please try again later.",
    successTitle: "Message Sent",
    successPrefix: "Your inquiry has been sent to",
    sendAnother: "Send Another",
    mailSubjectPrefix: "Project Inquiry from",
    map: {
      ariaLabel: "Global Office Locations Map",
      imgAriaLabel:
        "World map highlighting Roacs office locations in USA, Chile, Réunion, and India",
      officeSuffix: "Office",
      openInMaps: "Open in Google Maps",
      countries: {
        usa: "USA",
        chile: "Chile",
        reunion: "Réunion",
        india: "India",
      },
    },
  },

  fr: {
    ariaLabel: "Contacter Roacs Corporation",
    introText:
      "Construisons ensemble des systèmes résilients. Contactez nos pôles d'ingénierie mondiaux pour vos audits d'architecture, logiciels sur mesure ou projets IA.",
    subtitle: "Logiciels d'Entreprise & Ingénierie IA",
    locationsSummary: "États-Unis · Inde · Chili · La Réunion",
    formTitle: "Contactez-nous",
    formSubtitle:
      "Présentez-nous votre projet, votre calendrier ou vos objectifs techniques et notre équipe d'ingénierie vous répondra sous 24 heures.",
    firstName: "Prénom",
    lastName: "Nom",
    company: "Nom de l'entreprise",
    emailPlaceholder: "vous@entreprise.com",
    emailAria: "Adresse e-mail",
    phone: "Téléphone",
    messagePlaceholder: "Parlez-nous de votre projet...",
    messageAria: "Message",
    submitBtn: "ENVOYER LE MESSAGE",
    errorRequired: "Veuillez renseigner votre prénom, votre e-mail et votre message.",
    errorEmail: "Veuillez saisir une adresse e-mail valide.",
    errorSubmit: "Impossible d'envoyer votre message. Veuillez réessayer plus tard.",
    successTitle: "Message envoyé",
    successPrefix: "Votre demande a été envoyée à",
    sendAnother: "Envoyer un autre",
    mailSubjectPrefix: "Demande de projet de",
    map: {
      ariaLabel: "Carte des bureaux mondiaux",
      imgAriaLabel:
        "Carte du monde présentant les bureaux de Roacs aux États-Unis, au Chili, à La Réunion et en Inde",
      officeSuffix: "Bureau",
      openInMaps: "Ouvrir dans Google Maps",
      countries: {
        usa: "États-Unis",
        chile: "Chili",
        reunion: "La Réunion",
        india: "Inde",
      },
    },
  },

  es: {
    ariaLabel: "Contactar a Roacs Corporation",
    introText:
      "Construyamos juntos algo resiliente. Comuníquese con nuestros centros globales de ingeniería para revisiones de arquitectura, software a medida o integración de IA.",
    subtitle: "Software Empresarial e Ingeniería de IA",
    locationsSummary: "EE. UU. · India · Chile · Reunión",
    formTitle: "Contáctenos",
    formSubtitle:
      "Cuéntenos sobre su proyecto, plazos u objetivos técnicos y nuestro equipo de ingeniería le responderá en menos de 24 horas.",
    firstName: "Nombre",
    lastName: "Apellido",
    company: "Empresa",
    emailPlaceholder: "usted@empresa.com",
    emailAria: "Correo electrónico",
    phone: "Teléfono",
    messagePlaceholder: "Cuéntenos sobre su proyecto...",
    messageAria: "Mensaje",
    submitBtn: "ENVIAR MENSAJE",
    errorRequired: "Por favor complete su nombre, correo electrónico y mensaje.",
    errorEmail: "Por favor ingrese una dirección de correo válida.",
    errorSubmit: "No se pudo enviar su mensaje. Inténtelo de nuevo más tarde.",
    successTitle: "Mensaje enviado",
    successPrefix: "Su consulta se ha enviado a",
    sendAnother: "Enviar otro",
    mailSubjectPrefix: "Consulta de proyecto de",
    map: {
      ariaLabel: "Mapa global de oficinas",
      imgAriaLabel:
        "Mapa mundial destacando las oficinas de Roacs en EE. UU., Chile, Reunión e India",
      officeSuffix: "Oficina",
      openInMaps: "Abrir en Google Maps",
      countries: {
        usa: "EE. UU.",
        chile: "Chile",
        reunion: "Reunión",
        india: "India",
      },
    },
  },

  ar: {
    ariaLabel: "تواصل مع Roacs Corporation",
    introText:
      "لنبني معاً أنظمة رقمية متينة ومرنة. تواصل مع مراكزنا الهندسية العالمية لمراجعات البنية التقنية أو البرمجيات المخصصة أو تكامل الذكاء الاصطناعي.",
    subtitle: "برمجيات المؤسسات وهندسة الذكاء الاصطناعي",
    locationsSummary: "الولايات المتحدة · الهند · تشيلي · ريونيون",
    formTitle: "تواصل معنا",
    formSubtitle:
      "أخبرنا عن مشروعك أو جدولك الزمني أو أهدافك التقنية، وسيعود إليك فريقنا الهندسي خلال 24 ساعة.",
    firstName: "الاسم الأول",
    lastName: "اسم العائلة",
    company: "اسم الشركة",
    emailPlaceholder: "you@company.com",
    emailAria: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    messagePlaceholder: "أخبرنا عن مشروعك...",
    messageAria: "الرسالة",
    submitBtn: "إرسال الرسالة",
    errorRequired: "يرجى تعبئة الاسم الأول والبريد الإلكتروني والرسالة.",
    errorEmail: "يرجى إدخال عنوان بريد إلكتروني صحيح.",
    errorSubmit: "تعذر إرسال رسالتك. يرجى المحاولة مرة أخرى لاحقاً.",
    successTitle: "تم إرسال الرسالة",
    successPrefix: "تم إرسال استفسارك إلى",
    sendAnother: "إرسال رسالة أخرى",
    mailSubjectPrefix: "استفسار مشروع من",
    map: {
      ariaLabel: "خريطة مواقع مكاتبنا العالمية",
      imgAriaLabel:
        "خريطة العالم توضح مكاتب Roacs في الولايات المتحدة وتشيلي وريونيون والهند",
      officeSuffix: "مكتب",
      openInMaps: "فتح في خرائط Google",
      countries: {
        usa: "الولايات المتحدة",
        chile: "تشيلي",
        reunion: "ريونيون",
        india: "الهند",
      },
    },
  },
};
