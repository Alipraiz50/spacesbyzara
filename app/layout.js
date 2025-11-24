import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";

// Elegant Serif for Headings
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: '--font-serif',
  display: 'swap',
});

// Clean Modern Sans for Body
const manrope = Manrope({ 
  subsets: ["latin"],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata = {
  title: "Spaces by Zara | Interior Architecture",
  description: " Interior Design Studio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-white text-charcoal">{children}</body>
    </html>
  );
}