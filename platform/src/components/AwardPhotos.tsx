import Image from "next/image";
import cheque from "../../public/images/award/e-mboni-hackathon-cheque.jpg";
import speaking from "../../public/images/award/e-mboni-hackathon-speaking.jpg";

const chequeAlt = "On stage at DSE Talent Connect with a large Startup Hackathon cheque for 7,500,000 Rwandan francs, made out to E-Mboni";

export function ChequePhoto({ sizes, className = "", eager = false }: { sizes: string; className?: string; eager?: boolean }) {
  return <Image src={cheque} alt={chequeAlt} placeholder="blur" quality={90} loading={eager ? "eager" : "lazy"} sizes={sizes} className={`rounded-xl ${className}`} />;
}

/** Both award photos, the smaller one laid over the corner of the larger, with the caption beside it. `ring` matches the page behind. */
export default function AwardPhotos({ ring, muted, eager }: { ring: string; muted: string; eager?: boolean }) {
  return (
    <figure className="w-full max-w-[36rem]">
      <ChequePhoto eager={eager} sizes="(min-width: 640px) 576px, 90vw" className="h-auto w-full" />
      <div className="flex items-start gap-5 pl-1">
        <figcaption className={`flex-1 pt-3 text-sm leading-relaxed ${muted}`}>The E-Mboni cheque, presented at Kigali Serena Hotel on 16 June 2026.</figcaption>
        <Image src={speaking} alt="A speaker with a microphone, in front of a banner about Rwanda’s youth and the digital economy" placeholder="blur" quality={90} sizes="(min-width: 640px) 240px, 45vw"
          className={`relative -mt-[6%] h-auto w-[46%] rounded-xl border-[6px] ${ring}`} />
      </div>
    </figure>
  );
}
