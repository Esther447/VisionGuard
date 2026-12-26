import Image from "next/image";
import mark from "../../public/images/e-mboni-mark.jpg";

export default function EMboniMark({ className = "", eager = false }: { className?: string; eager?: boolean }) {
  return (
    <Image
      src={mark}
      alt="E-Mboni logo: a clip-on wearable device with a camera, a round button and a speaker, set in front of a silver eye"
      placeholder="blur"
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      sizes="(min-width: 1024px) 440px, 80vw"
      className={`w-full h-auto rounded-[22%] ${className}`}
    />
  );
}
