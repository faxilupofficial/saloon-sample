import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#030712",
};

export const metadata = {
  title: "AURA | Premium Grooming & Styling Experience",
  description:
    "Professional haircuts, beard styling, facials, hair spa, and complete grooming services tailored for modern lifestyles. Step into luxury and experience grooming at its finest.",
  keywords: "luxury salon, premium grooming, haircuts, beard styling, hair spa, facials, bridal packages, groom packages",
  authors: [{ name: "AURA Luxury Salon" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={outfit.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
