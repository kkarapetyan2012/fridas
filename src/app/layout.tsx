import type { Metadata } from "next";
import Header from "./components/Header";
import Footer from "./components/Footer";
import localFont from "next/font/local";
import "./globals.css";

export const metadata: Metadata = {
  title: "Frida's",
  description: "Buy your flowers",
};


// register Geometria family
const geometria = localFont({
  src: [
    {
      path: "../../public/fonts/Geometria/Geometria-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/Geometria/Geometria-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-geometria",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning 
      className={geometria.variable}
    >
      <body suppressHydrationWarning className="bg-[#F5F5F5]">
        <main>
          <div className="app-container">
            <Header />
            {children}
            <Footer />
          </div>
        </main>
      </body>
    </html>
  );
}
