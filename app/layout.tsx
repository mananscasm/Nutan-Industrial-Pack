import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ToastProvider } from "@/components/toast-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nutanindustrialpack.com"),
  title: {
    default: "Nutan Industrial Pack | Industrial Packaging Machines",
    template: "%s | Nutan Industrial Pack",
  },
  description:
    "Premium industrial packaging machines, consumables, service support, and plant-ready automation for Indian manufacturers.",
  keywords: [
    "box strapping machines",
    "band sealers",
    "vacuum packaging machines",
    "shrink wrapping machines",
    "packaging consumables",
  ],
  openGraph: {
    title: "Nutan Industrial Pack",
    description:
      "Industrial packaging machines and consumables for production teams.",
    url: "https://nutanindustrialpack.com",
    siteName: "Nutan Industrial Pack",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-950">
        <ToastProvider />
        {children}
      </body>
    </html>
  );
}
