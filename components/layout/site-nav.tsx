import { actionGetMenuEvento } from "@/actions/inicio/action-get-menu-evento";
import type { NavLink } from "@/consts/layout/const-nav";

import { buildNavMenu } from "./nav-menu-config";
import { SiteNavClient } from "./site-nav-client";

interface SiteNavProps {
  alwaysSolid?: boolean;
}

export async function SiteNav({ alwaysSolid = false }: SiteNavProps) {
  const menuEvento = await actionGetMenuEvento();

  const specialEvent: NavLink | null =
    menuEvento?.activo && menuEvento.evento
      ? {
          label: menuEvento.evento.titulo.toUpperCase(),
          href: "/evento-especial",
          isSpecial: true,
        }
      : null;

  return (
    <SiteNavClient menu={buildNavMenu(specialEvent)} alwaysSolid={alwaysSolid} />
  );
}
