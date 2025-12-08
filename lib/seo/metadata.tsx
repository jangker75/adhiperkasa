import { Metadata } from "next";

interface SEOProps {
  title: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: "website" | "article";
  canonical?: string;
  noIndex?: boolean;
}

const defaultSEO = {
  siteName: "CV. Adhi Perkasa Alumindo",
  description:
    "Perusahaan spesialis desain perumahan dan produk interior-eksterior rumah seperti garage door, sun louvre, folding door, aluminium doors & windows.",
  url: "https://adhiperkasaalumindo.com",
  locale: "id_ID",
  twitterHandle: "@adhiperkasa",
};

export function generateMetadata({
  title,
  description = defaultSEO.description,
  keywords = [],
  ogImage = "/images/og-image.jpg",
  ogType = "website",
  canonical,
  noIndex = false,
}: SEOProps): Metadata {
  const fullTitle = `${title} | ${defaultSEO.siteName}`;
  const ogImageUrl = ogImage.startsWith("http")
    ? ogImage
    : `${defaultSEO.url}${ogImage}`;

  return {
    title: fullTitle,
    description,
    keywords: keywords.join(", "),
    authors: [{ name: defaultSEO.siteName }],
    creator: defaultSEO.siteName,
    publisher: defaultSEO.siteName,
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    alternates: {
      canonical: canonical || defaultSEO.url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical || defaultSEO.url,
      siteName: defaultSEO.siteName,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: defaultSEO.locale,
      type: ogType,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl],
      creator: defaultSEO.twitterHandle,
    },
  };
}

// JSON-LD structured data generators
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: defaultSEO.siteName,
    description: defaultSEO.description,
    url: defaultSEO.url,
    logo: `${defaultSEO.url}/images/logo.png`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+62-xxx-xxxx-xxxx",
      contactType: "customer service",
      availableLanguage: ["Indonesian", "English"],
    },
    sameAs: [
      "https://facebook.com/adhiperkasa",
      "https://instagram.com/adhiperkasa",
    ],
  };
}

export function generateLocalBusinessSchema(settings?: {
  address?: string;
  phone?: string;
  email?: string;
  businessHours?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: defaultSEO.siteName,
    description: defaultSEO.description,
    url: defaultSEO.url,
    image: `${defaultSEO.url}/images/logo.png`,
    telephone: settings?.phone,
    email: settings?.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings?.address,
      addressLocality: "Surabaya",
      addressRegion: "Jawa Timur",
      addressCountry: "ID",
    },
    openingHours: settings?.businessHours,
    priceRange: "$$",
  };
}

export function generateProductSchema(product: {
  name: string;
  description: string;
  image: string;
  slug: string;
  category?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image.startsWith("http")
      ? product.image
      : `${defaultSEO.url}${product.image}`,
    url: `${defaultSEO.url}/products/${product.slug}`,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: defaultSEO.siteName,
    },
    manufacturer: {
      "@type": "Organization",
      name: defaultSEO.siteName,
    },
  };
}

export function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${defaultSEO.url}${item.url}`,
    })),
  };
}

// Component for injecting JSON-LD
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
