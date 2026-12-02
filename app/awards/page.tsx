import type { Metadata } from "next";
import { Suspense } from "react";

import { AwardsHub } from "@/components/awards/awards-hub";
import { AwardsSkeleton } from "@/components/awards/awards-skeleton";

const TITLE = "MBN Awards — Premios a la Música Ecuatoriana | MBN Ecuador";
const DESCRIPTION =
  "Galería de cada gala de MBN Awards: revive los mejores momentos de los Premios Mis Bandas Nacionales, el galardón oficial de la música ecuatoriana.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "premios música ecuatoriana",
    "MBN Awards galardonados",
    "premios MBN",
    "premiación Mis Bandas Nacionales",
  ],
  alternates: { canonical: "/awards" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_EC",
    url: "/awards",
  },
  twitter: { card: "summary_large_image" },
};

interface AwardsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default function AwardsPage({ searchParams }: AwardsPageProps) {
  return (
    <Suspense fallback={<AwardsSkeleton />}>
      <AwardsHub searchParams={searchParams} />
    </Suspense>
  );
}
