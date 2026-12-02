import { FaWhatsapp } from "react-icons/fa";

import { buildWhatsappUrl } from "@/consts/booking/const-whatsapp";

interface CtaWhatsappProps {
  message: string;
  label: string;
}

export function CtaWhatsapp({ message, label }: CtaWhatsappProps) {
  return (
    <a
      href={buildWhatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="eyebrow inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[#f51e45] px-8 py-3 text-[11px] text-white shadow-sm transition-all hover:gap-3 hover:bg-crimson font-lato"
    >
      <FaWhatsapp className="size-4" />
      {label}
    </a>
  );
}
