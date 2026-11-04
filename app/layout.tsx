import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hídrico Química | Adesivos Industriais de Alto Desempenho",
  description:
    "Engenharia química com propósito. Adesivos industriais para pisos de madeira, grama sintética e revestimentos. +30 anos de experiência. Curitiba, PR.",
  keywords: [
    "adesivos industriais",
    "cola PU",
    "pisos de madeira",
    "grama sintética",
    "FabCol",
    "Hídrico Química",
    "Curitiba",
  ],
  openGraph: {
    title: "Hídrico Química | Adesivos Industriais",
    description:
      "Formulações de alta performance para pisos, madeiras e grama sintética. Mais de 30 anos de tradição.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={jakarta.variable}>
      <body className="min-h-full flex flex-col antialiased">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MGNGLNGD"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />

        {/* Google Tag Manager
            A tag do Google Ads (AW-18123878225) é carregada pelo próprio GTM
            (acionamento "Initialization - All Pages"). Aqui só definimos a
            função gtag(), usada para disparar a conversão no formulário de contato. */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MGNGLNGD');
          `}
        </Script>

      </body>
    </html>
  );
}
