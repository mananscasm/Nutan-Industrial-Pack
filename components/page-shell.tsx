import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { defaultSiteSettings } from "@/lib/data";
import type { SiteSettings } from "@/lib/types";

export function PageShell({
  children,
  settings = defaultSiteSettings,
}: {
  children: ReactNode;
  settings?: SiteSettings;
}) {
  return (
    <>
      <Navbar settings={settings} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <WhatsAppButton settings={settings} />
    </>
  );
}
