import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.css";
import { Providers } from "@/components/providers";
import { JsonLd, generateOrganizationSchema } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "CV. Adhi Perkasa Alumindo",
    template: "%s | CV. Adhi Perkasa Alumindo",
  },
  description:
    "Perusahaan spesialis desain perumahan dan produk interior-eksterior rumah seperti garage door, sun louvre, folding door, aluminium doors & windows.",
  metadataBase: new URL("https://adhiperkasaalumindo.com/"),
  openGraph: {
    title: "CV. Adhi Perkasa Alumindo",
    description:
      "Spesialis aluminium dan interior-eksterior rumah: garage door, sun louvre, folding door, aluminium doors & windows.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "CV. Adhi Perkasa Alumindo",
    description:
      "Spesialis aluminium dan interior-eksterior rumah.",
  },
  icons: {
    icon: "/images/logo.png",
  },
  robots: {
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <JsonLd data={generateOrganizationSchema()} />
      </head>
      <body className={`${inter.className} min-h-screen bg-background text-foreground antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
