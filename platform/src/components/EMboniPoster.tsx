import Image from "next/image";
import poster from "../../public/images/e-mboni-poster.jpg";

const alt = "Three VisionGuard team members wearing E-Mboni on their shirts, on the E-Mboni poster";

/** The E-Mboni poster. The file is 503 px wide, so keep it at about 24rem or less. */
export default function EMboniPoster({ sizes, className, eager = false }: { sizes: string; className: string; eager?: boolean }) {
  return <Image src={poster} alt={alt} placeholder="blur" quality={90} loading={eager ? "eager" : "lazy"} sizes={sizes} className={className} />;
}
