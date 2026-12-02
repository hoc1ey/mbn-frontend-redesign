const WHATSAPP_NUMBER = "593990000000";

const BOOKING_MESSAGE_TEMPLATE = (artistName: string) =>
  `Hola MBN Booking, solicito cotización para contratar a ${artistName}.`;

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildBookingWhatsappMessage(artistName: string): string {
  return BOOKING_MESSAGE_TEMPLATE(artistName);
}

export function buildBookingWhatsappUrl(artistName: string): string {
  return buildWhatsappUrl(BOOKING_MESSAGE_TEMPLATE(artistName));
}
