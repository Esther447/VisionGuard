import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroEye from "@/components/HeroEye";

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Hero() {
  return (
    <section className="overflow-clip">
      <div className="wrap grid gap-y-8 lg:grid-cols-[1.08fr_1fr] items-center pt-8 pb-16 lg:py-0 lg:min-h-[min(86svh,54rem)]">
        <div className="order-2 lg:order-1 relative">
          <h1 className="display rise">Websites, smart devices and assistive technology, built in Kigali.</h1>
          <p className="lede rise mt-6 max-w-[34rem]" style={delay(1)}>
            VisionGuard helps businesses and schools work better online, and makes E-Mboni,
            a wearable assistant for people who are blind or visually impaired.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={delay(2)}>
            <Link href="/contact" className="btn btn-solid">Start a project <ArrowRight size={18} aria-hidden /></Link>
            <Link href="/projects/e-mboni" className="btn btn-line">Meet E-Mboni</Link>
          </div>
        </div>
        <HeroEye className="order-1 lg:order-2 w-full max-w-[30rem] lg:max-w-none lg:w-[122%] h-auto mx-auto lg:mx-0" />
      </div>
    </section>
  );
}
