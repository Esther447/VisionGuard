import Link from "next/link";
import { ArrowRight, Trophy } from "lucide-react";
import { ChequePhoto } from "@/components/AwardPhotos";
import AwardPost from "@/components/AwardPost";
import EMboniMark from "@/components/EMboniMark";
import { eMboni } from "@/lib/e-mboni";

/** E-Mboni in brief: one of our products, next to the work we do for clients. */
export default function OwnProduct({ eager = false }: { eager?: boolean }) {
  return (
    <section className="bg-night text-white">
      <div className="wrap grid items-center gap-x-12 gap-y-7 py-12 md:grid-cols-[13rem_1fr] lg:grid-cols-[11rem_1.25fr_1fr] lg:py-14">
        <div className="w-40 md:w-full" data-reveal><EMboniMark eager={eager} sizes="(min-width: 768px) 224px, 160px" /></div>
        <div data-reveal>
          <p className="flex items-center gap-2 font-semibold text-[#ffd27a]"><Trophy size={18} aria-hidden className="shrink-0" />{eMboni.award}</p>
          <h2 className="title mt-2">E-Mboni, a product of our own</h2>
          <p className="mt-3 max-w-[36rem] leading-relaxed text-[#b6bfcd]">Alongside client work, we make our own technology. E-Mboni is a wearable that notices obstacles and guides people who are blind or visually impaired by voice.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/projects/e-mboni" className="btn bg-white text-[#07090d] hover:bg-[#cfdcff]">See E-Mboni <ArrowRight size={17} aria-hidden /></Link>
            <AwardPost onDark />
          </div>
        </div>
        <div className="md:col-start-2 lg:col-start-3" data-reveal>
          <ChequePhoto sizes="(min-width: 1024px) 380px, (min-width: 768px) 440px, 90vw" className="h-auto w-full max-w-[27rem]" />
        </div>
      </div>
    </section>
  );
}
