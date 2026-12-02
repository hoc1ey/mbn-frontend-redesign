import { buildBookingWhatsappMessage } from "@/consts/booking/const-whatsapp";
import { CtaWhatsapp as ServicesCtaWhatsapp } from "@/components/services/cta-whatsapp";

interface CtaWhatsappProps {
  artistName: string;
}

export function CtaWhatsapp({ artistName }: CtaWhatsappProps) {
  return (
    <ServicesCtaWhatsapp
      message={buildBookingWhatsappMessage(artistName)}
      label="Solicitar Contratación"
    />
  );
}
