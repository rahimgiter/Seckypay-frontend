import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import ScrollNav from "@/components/ScrollNav";
import { EnvProvider } from "@/contexts/EnvContext";
import { BrandProvider } from "@/contexts/BrandContext";
import EnvBanner from "@/components/EnvBanner";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SeckyPay — One API. Multiple Payment Networks.",
  description:
    "Plateforme d'orchestration, d'intégration et de distribution d'API de paiement au Burkina Faso. Collect, Payout, Withdrawal. 0 abonnement, commission seule.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "SeckyPay",
  },
  openGraph: {
    title: "SeckyPay — One API. Multiple Payment Networks.",
    description: "Collect, Payout, Withdrawal. Un seul endpoint pour tous vos flux de paiement.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = {
  themeColor: "#0049F5",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning className={poppins.variable}>
      <head>
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/icon.png" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}

              if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js').catch(() => {});
                });
              }
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <EnvProvider>
          <EnvBanner />
          <BrandProvider>
          {children}
          </BrandProvider>
          <ScrollNav />
        </EnvProvider>
      </body>
    </html>
  );
}