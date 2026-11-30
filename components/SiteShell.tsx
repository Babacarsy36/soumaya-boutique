import Header from "@/components/Header";
import PromoBar from "@/components/PromoBar";
import Footer from "@/components/Footer";
import { OrderProvider } from "@/lib/order";
import { getSettings } from "@/lib/site";

export default async function SiteShell({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <OrderProvider whatsapp={settings.whatsapp}>
      <div className="flex min-h-dvh flex-col">
        <PromoBar text={settings.promo} until={settings.promoUntil} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </OrderProvider>
  );
}
