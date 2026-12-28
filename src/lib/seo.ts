import type { Metadata } from "next";
import { SITE } from "@/data/site";

interface BuildMetaInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/hero-1.webp",
  noIndex = false,
  keywords = [],
}: BuildMetaInput): Metadata {
  const canonical = `${SITE.url}${path === "/" ? "" : path}`;
  const ogImage = image.startsWith("http") ? image : `${SITE.url}${image}`;

  return {
    title,
    description,
    keywords: [
      "online Quran classes",
      "learn Quran online",
      "Noorani Qaida online",
      "online Tajweed classes",
      "online Hifz classes",
      "Ayat Online Quran Academy",
      ...keywords,
    ],
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: SITE.name,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1024,
          height: 802,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE.name,
    alternateName: SITE.shortName,
    url: SITE.url,
    logo: `${SITE.url}${SITE.logo}`,
    description: SITE.description,
    email: SITE.email,
    telephone: `+${SITE.whatsappNumber}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bahawalpur",
      addressCountry: "PK",
    },
    areaServed: ["GB", "US", "CA", "AU", "AE", "SA", "Worldwide"],
    sameAs: [
      SITE.social.facebook,
      SITE.social.instagram,
      SITE.social.linkedin,
      SITE.social.x,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${SITE.whatsappNumber}`,
      contactType: "customer service",
      availableLanguage: ["English", "Arabic", "Urdu"],
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function courseListJsonLd(
  courses: { title: string; shortDescription: string; categoryHref: string; id: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: courses.map((course, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Course",
        name: course.title,
        description: course.shortDescription,
        url: `${SITE.url}${course.categoryHref}#${course.id}`,
        provider: {
          "@type": "EducationalOrganization",
          name: SITE.name,
          sameAs: SITE.url,
        },
      },
    })),
  };
}

export function webPageSpeakableJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: `${SITE.url}${path === "/" ? "" : path}`,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".aeo-summary", "h1"],
    },
    isPartOf: {
      "@type": "WebSite",
      name: SITE.name,
      url: SITE.url,
    },
  };
}

export function packagesOfferCatalogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Online Quran & Islamic Studies 1-on-1 Classes",
    provider: {
      "@type": "EducationalOrganization",
      name: SITE.name,
      url: SITE.url,
    },
    areaServed: "Worldwide",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: "35",
      highPrice: "110",
      offerCount: "15",
      url: `${SITE.url}/packages`,
    },
  };
}
