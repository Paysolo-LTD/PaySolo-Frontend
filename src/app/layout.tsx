import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: {
    default: "Paysolo - Global Payment Solutions for Freelancers",
    template: "%s | Paysolo",
  },
  description: "Paysolo provides secure, fast, and reliable global payment solutions designed specifically for freelancers and independent contractors worldwide.",
  keywords: [
    "freelancer payments",
    "global payments",
    "payment solutions",
    "freelance finance",
    "international transfers",
    "payment processing",
    "freelancer banking",
    "digital payments",
  ],
  authors: [{ name: "Paysolo Team" }],
  creator: "Paysolo",
  publisher: "Paysolo",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://paysolo.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://paysolo.com",
    title: "Paysolo - Global Payment Solutions for Freelancers",
    description: "Secure, fast, and reliable global payment solutions designed specifically for freelancers and independent contractors worldwide.",
    siteName: "Paysolo",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Paysolo - Global Payment Solutions for Freelancers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Paysolo - Global Payment Solutions for Freelancers",
    description: "Secure, fast, and reliable global payment solutions designed specifically for freelancers and independent contractors worldwide.",
    images: ["/og-image.jpg"],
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className={`${manrope.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}