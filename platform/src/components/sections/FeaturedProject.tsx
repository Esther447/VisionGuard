import Link from "next/link";
import { ArrowRight } from "lucide-react";
import EMboniMark from "@/components/EMboniMark";
import WalkScene from "@/components/WalkScene";
import { eMboni } from "@/lib/e-mboni";

export default function FeaturedProject() {
  return (
    <section className="bg-night text-white">
      <div className="wrap section !pb-4 grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20 items-center">
        <div data-reveal className="max-w-[30rem] mx-auto w-full"><EMboniMark /></div>
        <div>
          <h2 className="display" data-reveal="wipe">E-Mboni helps blind people walk with confidence.</h2>
          <p className="lede !text-[#b6bfcd] mt-6 max-w-[36rem]" data-reveal>{eMboni.solution}</p>
          <Link href="/projects/e-mboni" data-reveal className="btn mt-8 bg-white text-[#07090d] hover:bg-[#cfdcff]">See the project <ArrowRight size={18} aria-hidden /></Link>
        </div>
      </div>
      <WalkScene />
    </section>
  );
}
