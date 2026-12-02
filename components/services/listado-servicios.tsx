import { ServiceCard } from "@/components/services/service-card";
import type { ServiceItem } from "@/interfaces/servicios/interface-service";

interface ListadoServiciosProps {
  services: ServiceItem[];
}

export function ListadoServicios({ services }: ListadoServiciosProps) {
  if (services.length === 0) {
    return (
      <div className="mt-20 text-center text-sm font-semibold uppercase tracking-widest text-slate-ink/50 font-lato">
        No hay servicios activos
      </div>
    );
  }

  return (
    <div className="mt-12 space-y-12">
      {services.map((service, index) => (
        <ServiceCard key={service.title} service={service} index={index} />
      ))}
    </div>
  );
}
