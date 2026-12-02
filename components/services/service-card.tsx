import Image from "next/image";

import { CtaWhatsapp } from "@/components/services/cta-whatsapp";
import type { ServiceItem } from "@/interfaces/servicios/interface-service";

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const isReversed = index % 2 !== 0;
  const itemNumber = String(index + 1).padStart(2, "0");

  return (
    <article className="group relative overflow-hidden rounded-xl border border-slate-ink/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl md:grid md:h-80 md:grid-cols-2">
      <div
        className={`relative h-60 w-full overflow-hidden md:h-full ${
          isReversed ? "md:order-2" : "md:order-1"
        }`}
      >
        <Image
          src={service.image}
          alt={service.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-slate-ink/5 transition-colors group-hover:bg-transparent" />
      </div>

      <div
        className={`relative flex flex-col justify-between p-6 md:p-8 ${
          isReversed ? "md:order-1" : "md:order-2"
        }`}
      >
        <span className="absolute right-6 top-4 select-none text-6xl font-black text-slate-ink/5 font-lato">
          {itemNumber}
        </span>

        <div>
          <span className="eyebrow text-[10px] font-bold uppercase tracking-widest text-[#f51e45] font-lato">
            {service.subtitle}
          </span>
          <h2 className="display-xl mt-2 max-w-sm text-2xl font-bold uppercase leading-tight tracking-wide text-slate-ink md:text-3xl font-lato">
            {service.title}
          </h2>
          <p className="mt-4 line-clamp-3 text-xs leading-relaxed text-slate-ink/80 md:line-clamp-4 md:text-sm">
            {service.description}
          </p>
        </div>

        <div className="mt-6 flex justify-center border-t border-slate-ink/10 pt-5">
          <CtaWhatsapp message={service.whatsappMessage} label="Consultar por WhatsApp" />
        </div>
      </div>
    </article>
  );
}
