import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://farabicoachingcentre.com"),
  title: {
    default: "Farabi Coaching Centre Karachi | Best Coaching for IX–XII, I.Com, B.Com",
    template: "%s | Farabi Coaching Centre",
  },
  description:
    "Farabi Coaching Centre is Karachi's trusted educational coaching institute specialising in concept-based learning for Classes IX–XII (Science & Commerce), I.Com, B.Com, and English Language courses. Located in Green Town, Shah Faisal Colony. Admissions open for 2025–26 and 2026–27.",
  keywords: [
    "coaching centre Karachi",
    "tuition centre Karachi",
    "matric coaching Karachi",
    "FSc coaching Karachi",
    "ICom BCom coaching",
    "English language course Karachi",
    "Farabi Coaching Centre",
    "Shah Faisal Colony coaching",
    "Green Town tuition",
    "concept based learning",
  ],
  authors: [{ name: "Farabi Coaching Centre" }],
  creator: "Farabi Coaching Centre",
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://farabicoachingcentre.com",
    siteName: "Farabi Coaching Centre",
    title: "Farabi Coaching Centre Karachi | Best Coaching for IX–XII, I.Com, B.Com",
    description:
      "Empowering young minds with concept-based learning. Classes IX–XII, I.Com, B.Com & English. Karachi, Pakistan.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Farabi Coaching Centre – Students learning in a bright classroom",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Farabi Coaching Centre Karachi",
    description:
      "Concept-based coaching for IX–XII, I.Com, B.Com & English. Admissions open – limited seats.",
    images: [
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=630&fit=crop",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Farabi Coaching Centre",
  description:
    "Educational coaching institute in Karachi, Pakistan specializing in concept-based learning for secondary and higher secondary levels.",
  url: "https://farabicoachingcentre.com",
  logo: "https://farabicoachingcentre.com/logo.png",
  image:
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop",
  telephone: "+92-333-3737490",
  email: "shr.script@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "MC-851, Pathar Road (Pather Road), Green Town",
    addressLocality: "Shah Faisal Colony / Korangi Town",
    addressRegion: "Karachi, Sindh",
    postalCode: "75230",
    addressCountry: "PK",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "24.8607",
    longitude: "67.0011",
  },
  hasMap: "https://maps.app.goo.gl/oGgcmdL6jRLf9xkRA",
  sameAs: [
    "https://www.facebook.com/farabicoachingcentre/",
    "https://www.instagram.com/farabicoachingcentre/",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "20:00",
    },
  ],
  priceRange: "$$",
  knowsAbout: [
    "Matric (Class IX–X)",
    "Intermediate (Class XI–XII)",
    "I.Com",
    "B.Com",
    "English Language",
    "Science stream coaching",
    "Commerce stream coaching",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
