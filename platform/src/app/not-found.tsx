import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main" className="wrap flex-1 grid content-center justify-items-start py-24">
        <h1 className="display">We can’t see that page</h1>
        <p className="lede mt-6">It may have moved, or the address may have a typo.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-solid">Go to the homepage</Link>
          <Link href="/contact" className="btn btn-line">Contact us</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
