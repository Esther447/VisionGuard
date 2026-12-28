import type { StaticImageData } from "next/image";
import chantalle from "../../public/images/team/chantalle-uwitonze.jpg";
import diane from "../../public/images/team/diane-ingabire.jpg";
import esther from "../../public/images/team/esther-mushimiyimana.jpg";
import gervais from "../../public/images/team/gervais-tumukunde.jpg";
import kelia from "../../public/images/team/kelia-iradukunda.jpg";

/** Add a square photo to public/images/team and set it as `photo`. Without one, the person's initials are shown. */
type Member = { name: string; role: string; focus: string; desc: string; photo?: StaticImageData };

export const team: Member[] = [
  { name: "Esther Mushimiyimana", photo: esther, role: "Chief Executive Officer", focus: "Strategy and business development", desc: "Drives the company vision, builds partnerships, and leads product direction based on what the market needs." },
  { name: "Diane Ingabire", photo: diane, role: "Chief Technology Officer", focus: "Technical leadership and system architecture", desc: "Leads technical development, designs system architecture, and looks after quality across platforms, websites, and IoT." },
  { name: "Chantalle Uwitonze", photo: chantalle, role: "Fullstack Engineer", focus: "Frontend and business management", desc: "Leads frontend development, builds responsive interfaces, and works across the stack on every project." },
  { name: "Kelia Iradukunda", photo: kelia, role: "Backend and Training Lead", focus: "Fullstack engineering", desc: "Develops and maintains backend systems, and leads our training programs." },
  { name: "Gervais Tumukunde", photo: gervais, role: "Marketing and Growth Lead", focus: "Brand, content and campaigns", desc: "Manages our brand identity, content, and campaigns, and supports business growth alongside the CEO." },
];
