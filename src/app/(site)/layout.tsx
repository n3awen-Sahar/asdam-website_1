import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import WhatsAppButton from "@/components/site/WhatsAppButton";
import { getSiteSettings } from "@/lib/site-data";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { whatsapp } = getSiteSettings();

  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton phone={whatsapp} />
    </>
  );
}
