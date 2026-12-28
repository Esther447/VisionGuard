import { ViewTransition } from "react";
import Image from "next/image";
import mark from "../../public/images/e-mboni-mark.jpg";

/** The shared name makes the picture glide between pages when a visitor opens the project. */
export default function EMboniMark({ className = "", eager = false, sizes = "(min-width: 1024px) 370px, 85vw" }: { className?: string; eager?: boolean; sizes?: string }) {
  return (
    <ViewTransition name="e-mboni-mark" share="morph" default="none">
      <Image
        src={mark}
        alt="E-Mboni logo: a clip-on wearable device with a camera, a round button and a speaker, set in front of a silver eye"
        placeholder="blur"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        sizes={sizes}
        className={`w-full h-auto rounded-[15%] ${className}`}
      />
    </ViewTransition>
  );
}
