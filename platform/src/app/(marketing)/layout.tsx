import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main" className="flex-1">{children}</main>
      <Footer />
      <Motion />
    </div>
  );
}
