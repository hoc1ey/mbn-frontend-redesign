export interface BrandLogoItem {
  name: string;
  image: string;
  href: string;
}

export const BRAND_LOGOS: BrandLogoItem[] = [
  { name: "MBN", image: "/assets/logo-1.png", href: "/" },
  { name: "MBN Radio", image: "/assets/logo-2.png", href: "/radio" },
  { name: "MBN News", image: "/assets/logo-3.png", href: "/news" },
  { name: "MBN TV", image: "/assets/logo-4.png", href: "https://youtube.com" },
  { name: "MBN Booking", image: "/assets/logo-5.png", href: "/booking" },
  { name: "MBN Awards", image: "/assets/logo-6.png", href: "/#awards" },
  { name: "MBN Records", image: "/assets/logo-7.png", href: "/#records" },
  { name: "MBN Live", image: "/assets/logo-8.png", href: "/#shows" },
];
