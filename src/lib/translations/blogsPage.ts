import type { Locale } from "@/lib/i18n";

export interface BlogsPageTranslations {
  heroSlider: {
    sectionAriaLabel: string;
    prevSlideLabel: string;
    nextSlideLabel: string;
    allArticlesLabel: string;
  };
  magazine: {
    eyebrow: string;
    heading: string;
    articlesLabel: string;
    readArticle: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    allBlogsLabel: string;
    showLessLabel: string;
    noResultsLabel: string;
  };
  articleView: {
    backToBlog: string;
    keyTakeaways: string;
    discussCta: string;
    prevArticle: string;
    nextArticle: string;
    moreArticlesAriaLabel: string;
    shareArticle: string;
    instagramHint: string;
  };
}

export const BLOGS_PAGE_TRANSLATIONS: Record<Locale, BlogsPageTranslations> = {
  en: {
    heroSlider: {
      sectionAriaLabel: "Featured Blog Topics",
      prevSlideLabel: "Previous slide",
      nextSlideLabel: "Next slide",
      allArticlesLabel: "All Articles ↓",
    },
    magazine: {
      eyebrow: "Journal",
      heading: "Latest from engineering.",
      articlesLabel: "articles",
      readArticle: "Read article",
      searchPlaceholder: "Search blogs...",
      searchAriaLabel: "Search blogs",
      allBlogsLabel: "All Blogs",
      showLessLabel: "Show Less",
      noResultsLabel: "No articles match your search.",
    },
    articleView: {
      backToBlog: "Back to Engineering Blog",
      keyTakeaways: "Key Takeaways",
      discussCta: "Discuss this architecture",
      prevArticle: "Previous Article",
      nextArticle: "Next Article",
      moreArticlesAriaLabel: "More blog articles",
      shareArticle: "Share",
      instagramHint: "Link copied — paste in your Instagram post, story or bio.",
    },
  },

  fr: {
    heroSlider: {
      sectionAriaLabel: "Sujets du blog en vedette",
      prevSlideLabel: "Diapositive précédente",
      nextSlideLabel: "Diapositive suivante",
      allArticlesLabel: "Tous les articles ↓",
    },
    magazine: {
      eyebrow: "Journal",
      heading: "Derniers articles d'ingénierie.",
      articlesLabel: "articles",
      readArticle: "Lire l'article",
      searchPlaceholder: "Rechercher des articles...",
      searchAriaLabel: "Rechercher des articles",
      allBlogsLabel: "Tous les articles",
      showLessLabel: "Voir moins",
      noResultsLabel: "Aucun article ne correspond à votre recherche.",
    },
    articleView: {
      backToBlog: "Retour au Blog Ingénierie",
      keyTakeaways: "Points Clés",
      discussCta: "Discuter de cette architecture",
      prevArticle: "Article Précédent",
      nextArticle: "Article Suivant",
      moreArticlesAriaLabel: "Plus d'articles du blog",
      shareArticle: "Partager",
      instagramHint: "Lien copié — collez-le dans votre publication ou story Instagram.",
    },
  },

  es: {
    heroSlider: {
      sectionAriaLabel: "Temas destacados del blog",
      prevSlideLabel: "Diapositiva anterior",
      nextSlideLabel: "Siguiente diapositiva",
      allArticlesLabel: "Todos los artículos ↓",
    },
    magazine: {
      eyebrow: "Diario",
      heading: "Lo último en ingeniería.",
      articlesLabel: "artículos",
      readArticle: "Leer artículo",
      searchPlaceholder: "Buscar artículos...",
      searchAriaLabel: "Buscar artículos",
      allBlogsLabel: "Todos los artículos",
      showLessLabel: "Ver menos",
      noResultsLabel: "Ningún artículo coincide con su búsqueda.",
    },
    articleView: {
      backToBlog: "Volver al Blog de Ingeniería",
      keyTakeaways: "Puntos Clave",
      discussCta: "Hablar sobre esta arquitectura",
      prevArticle: "Artículo Anterior",
      nextArticle: "Siguiente Artículo",
      moreArticlesAriaLabel: "Más artículos del blog",
      shareArticle: "Compartir",
      instagramHint: "Enlace copiado — pégalo en tu publicación o historia de Instagram.",
    },
  },

  ar: {
    heroSlider: {
      sectionAriaLabel: "مواضيع المدونة المميزة",
      prevSlideLabel: "الشريحة السابقة",
      nextSlideLabel: "الشريحة التالية",
      allArticlesLabel: "جميع المقالات ↓",
    },
    magazine: {
      eyebrow: "المدونة الهندسية",
      heading: "أحدث المقالات الهندسية.",
      articlesLabel: "مقالات",
      readArticle: "اقرأ المقال",
      searchPlaceholder: "ابحث في المقالات...",
      searchAriaLabel: "ابحث في المقالات",
      allBlogsLabel: "جميع المقالات",
      showLessLabel: "عرض أقل",
      noResultsLabel: "لا توجد مقالات تطابق بحثك.",
    },
    articleView: {
      backToBlog: "العودة إلى المدونة الهندسية",
      keyTakeaways: "أبرز النقاط",
      discussCta: "ناقش هذه البنية الهندسية",
      prevArticle: "المقال السابق",
      nextArticle: "المقال التالي",
      moreArticlesAriaLabel: "مزيد من مقالات المدونة",
      shareArticle: "مشاركة",
      instagramHint: "تم نسخ الرابط — الصقه في منشورك أو قصتك على إنستغرام.",
    },
  },
};

const CATEGORY_FALLBACKS: Record<
  string,
  Partial<Record<Exclude<Locale, "en">, string>>
> = {
  "it services": {
    fr: "Services informatiques",
    es: "Servicios de TI",
    ar: "خدمات تكنولوجيا المعلومات",
  },
  "applied ai": {
    fr: "IA appliquée",
    es: "IA aplicada",
    ar: "الذكاء الاصطناعي التطبيقي",
  },
  "web security": {
    fr: "Sécurité Web",
    es: "Seguridad Web",
    ar: "أمان الويب",
  },
  "cloud native": {
    fr: "Cloud Native",
    es: "Nube Nativa",
    ar: "السحابة الأصلية",
  },
  "custom saas": {
    fr: "SaaS sur mesure",
    es: "SaaS a medida",
    ar: "برمجيات SaaS مخصصة",
  },
  "smart logistics": {
    fr: "Logistique intelligente",
    es: "Logística inteligente",
    ar: "الخدمات اللوجستية الذكية",
  },
  "edge vision": {
    fr: "Vision en périphérie",
    es: "Visión en el borde",
    ar: "الرؤية الحاسوبية الطرفية",
  },
  "e-governance": {
    fr: "E-Gouvernance",
    es: "Gobernanza digital",
    ar: "الحوكمة الإلكترونية",
  },
  engineering: {
    fr: "Ingénierie",
    es: "Ingeniería",
    ar: "الهندسة",
  },
  "case study": {
    fr: "Étude de cas",
    es: "Caso de estudio",
    ar: "دراسة حالة",
  },
  "private ai": {
    fr: "IA privée",
    es: "IA privada",
    ar: "الذكاء الاصطناعي الخاص",
  },
  "software engineering": {
    fr: "Génie logiciel",
    es: "Ingeniería de software",
    ar: "هندسة البرمجيات",
  },
  "data engineering": {
    fr: "Ingénierie des données",
    es: "Ingeniería de datos",
    ar: "هندسة البيانات",
  },
  category: {
    fr: "Catégorie",
    es: "Categoría",
    ar: "الفئة",
  },
};

export function localizeBlogCategory(
  rawCategory: string,
  locale: Locale,
  baseEnglishCategory?: string
): string {
  const cat = (rawCategory || "").trim();
  const base = (baseEnglishCategory || cat).trim();
  if (!cat) return base;
  if (locale === "en") return cat;
  // If already translated away from English base, keep the translated string
  if (baseEnglishCategory && cat.toLowerCase() !== base.toLowerCase()) {
    return cat;
  }
  const hit = CATEGORY_FALLBACKS[cat.toLowerCase()];
  if (hit?.[locale]) return hit[locale]!;
  return cat;
}
