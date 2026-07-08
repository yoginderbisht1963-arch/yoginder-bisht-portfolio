import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata = {
  title: "Yoginder S Bisht | Executive Business Leader Portfolio",
  description: "Executive Portfolio of Yoginder S Bisht. Over 35 years of global operations and business management leadership across India, South Asia, and Africa.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakartaSans.variable} scroll-smooth antialiased`}
    >
      <body className="bg-[#0B0F17] text-gray-100 font-body min-h-screen">
        {children}
      </body>
    </html>
  );
}
