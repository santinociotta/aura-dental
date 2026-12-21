import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { DemoBadge } from "@/components/demo-badge";
import { MotionProvider } from "@/components/motion-provider";
import { IS_DEMO } from "@/lib/deploy";
import { site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Aura Dental | Odontología estética en Palermo, Buenos Aires",
  description:
    "Clínica de odontología estética en Palermo, CABA. Diseño de sonrisa, alineadores invisibles, blanqueamiento LED, implantes y carillas. Reservá tu turno online.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: site.name,
    title: "Aura Dental | Odontología estética en Palermo",
    description:
      "Diseñamos tu sonrisa con tecnología 3D, sin dolor y con financiación. Reservá tu turno online.",
  },
  robots: IS_DEMO ? { index: false, follow: true } : { index: true, follow: true },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${cormorant.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-dvh">
        <MotionProvider>{children}</MotionProvider>
        <DemoBadge />
      </body>
    </html>
  );
}
