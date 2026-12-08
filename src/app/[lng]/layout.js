import "../../public/css/index.css";
import { Inter } from "next/font/google";
import { dir } from "i18next";
import { languages } from "../i18n/settings";

export async function generateStaticParams() {
  return languages.map((lng) => ({ lng }));
}

const inter = Inter({ subsets: ["latin"] });

const title = "Valère Douillé | Portfolio";
const description =
  "Welcome to my portfolio. Here you can find informations about me and my work. Let's start a project together!";

export const metadata = {
  metadataBase: new URL("https://valeredouille.com"),
  title,
  description,
  keywords: [
    "Développeur Web",
    "Software Engineer",
    "React",
    "3D",
    "Framer motion",
    "Web Developer",
    "Front end",
    "NextJS",
  ],
  authors: [{ name: "Valère Douillé" }],
  creator: "Valère Douillé",
  publisher: "Valère Douillé",
  robots: { index: true, follow: true },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icons-vd/favicon-16x16.png", sizes: "16x16" },
      { url: "/icons-vd/favicon-32x32.png", sizes: "32x32" },
    ],
    shortcut: "/icons-vd/apple-touch-icon.png",
    apple: [{ url: "/icons-vd/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: title,
    type: "website",
    images: ["/icons-vd/apple-touch-icon.png"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  themeColor: "#000",
};

export default async function RootLayout({ children, params }) {
  const { lng } = await params;
  return (
    <html lang={lng} dir={dir(lng)}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
