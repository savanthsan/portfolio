import { Space_Grotesk, Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Savanth Sanju — Software Engineer (Full-Stack, Backend & Cloud)",
  description:
    "Portfolio of Savanth Sanju, B.Tech IT undergraduate at CUSAT (2028) and Software Engineer building scalable full-stack systems with Django REST Framework, Next.js, TypeScript, PostgreSQL, and AWS.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[#0A0A0A] text-[#FAFAFA] font-sans antialiased overflow-x-hidden selection:bg-white selection:text-black">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
