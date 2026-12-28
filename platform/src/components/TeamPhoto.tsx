import Image, { type StaticImageData } from "next/image";

/** Square portrait, or the person's initials until we have a photo. The name is always written next to it, so the image needs no alt text. */
export default function TeamPhoto({ name, photo, sizes, className }: { name: string; photo?: StaticImageData; sizes: string; className: string }) {
  if (photo) return <Image src={photo} alt="" placeholder="blur" sizes={sizes} className={`shrink-0 object-cover outline -outline-offset-1 outline-ink/15 ${className}`} />;
  const initials = name.split(" ").map((part) => part[0]).join("");
  return <span aria-hidden="true" className={`grid shrink-0 place-items-center bg-band font-semibold text-soft ${className}`}>{initials}</span>;
}
