import Link from "next/link";

import { BrandLogoCard } from "@/components/about/brand-logo-card";
import { PageHeading } from "@/components/common/page-heading";
import { SITE_URL } from "@/consts/site/const-site";
import type { QuienesSomosData } from "@/interfaces/quienes-somos/interface-quienes-somos";

interface QuienesSomosProps {
  data: QuienesSomosData;
}

export function QuienesSomos({ data }: QuienesSomosProps) {
  const hasContent = data.contenido.trim().length > 0;

  return (
    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <BrandLogoCard src={data.foto} alt={data.titulo} />
      </div>

      <div className="lg:col-span-7">
        <span className="font-lato text-sm font-bold uppercase tracking-widest text-gold">
          Trayectoria &amp; Cultura
        </span>

        <PageHeading className="display-xl font-lato mt-2 text-4xl font-bold uppercase tracking-wider text-offwhite md:text-6xl lg:text-7xl">
          {data.titulo || "Quienes Somos"}
        </PageHeading>

        {data.seo_descripcion ? (
          <p className="font-lato mt-6 text-sm leading-relaxed text-offwhite/70 md:text-base">
            {data.seo_descripcion}
          </p>
        ) : null}

        {hasContent ? (
          <div
            className="font-lato mt-8 space-y-6 text-sm leading-relaxed text-offwhite/85 sm:text-base md:space-y-7 md:text-[1.05rem] [&>p]:mb-4 [&>p>strong]:font-bold [&>p>strong]:text-white [&>h2]:mt-8 [&>h2]:mb-3 [&>h2]:font-lato [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:uppercase [&>h2]:text-offwhite [&>h3]:mt-6 [&>h3]:mb-2 [&>h3]:font-lato [&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-offwhite [&>ul]:my-4 [&>ul]:list-disc [&>ul]:pl-6 [&>ol]:my-4 [&>ol]:list-decimal [&>ol]:pl-6 [&_a]:font-semibold [&_a]:text-[#f51e45] [&_a]:underline"
            dangerouslySetInnerHTML={{ __html: data.contenido }}
          />
        ) : (
          <div className="font-lato mt-8 space-y-6 text-sm leading-relaxed text-offwhite/85 sm:text-base md:space-y-7 md:text-[1.05rem]">
            <p>
              <strong className="text-white">MIS BANDAS NACIONALES ECUADOR</strong> es
              una Organización Cultural que trabaja por la Música Ec sin fines de
              lucro desde el año 2002 y autofinancia sus proyectos. Premio Cultural
              oficializado según ordenanza municipal en mi gestión como Concejala de
              Quito en el año 2006 y hasta la presente, trabajando en la promoción y
              difusión de música ecuatoriana recibiendo el Aval del Ministerio de
              Cultura y Patrimonio en enero del 2018.
            </p>

            <p>
              (<strong className="text-white">MBN ECUADOR</strong>) trabaja por la
              Promoción y Difusión de música ecuatoriana desde hace 15 años y se ha
              dedicado a crear sus públicos objetivos, fortalecer su propio grupo de
              consumo, mismos que se han ido formando, cristalizando y fidelizando a
              través de ferias virtuales con venta de discos, eventos masivos,
              conciertos, eventos culturales y de socialización, talleres para
              artistas, managers, promotores musicales, programadores de radio y
              otras actividades como la convención nacional y creación de la 1ra Red
              nacional de Promotores Musicales 2018 y la 1ra Convención Nacional de
              Medios Ecuador 2021.
            </p>

            <p>
              Los artistas realizan un registro en web{" "}
              <Link
                href={SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#f51e45] underline decoration-[#f51e45]/40 underline-offset-4 transition-colors hover:text-crimson"
              >
                www.mbnecuador.com
              </Link>{" "}
              para una socialización diaria con sus audiencias.{" "}
              <strong className="text-white">MBN RADIO – MBN TV</strong> es el
              espacio donde los artistas tienen su lugar para entrevistas y los fans
              los podían conocer diariamente. En la era digital suman estrategias de
              comunicación en MBN y las redes sociales son ahora nuestras
              fortalezas, mismas que dieron la fórmula y ayudaron a la creación y
              desarrollo de nuevas plataformas de Internet para la medición exacta
              de públicos, por edad, por estrato social, por localización
              geográfica, por gustos y selección de actividades.
            </p>

            <p>
              Lleva 13 años operando como Premio Cultural según Ordenanza Municipal
              otorgada el pasado 26 de octubre del 2006 gestionada en la concejalía
              de Nebraska Chiriboga quien pudo oficializar esta ordenanza; por tal
              motivo y siendo MBN un proyecto cultural desde el año 2002 con Nombre
              y Marca registrada en el IEPI bajo resolución Nro. 6042-07 63710-07 la
              cual trabaja por la Equidad, por la Diversidad Musical, la Unión de
              Ritmos y Géneros musicales, se ha constituido en el{" "}
              <strong className="text-gold tracking-wide">
                GRAMMY DE LA MÚSICA ECUATORIANA
              </strong>
              .
            </p>
          </div>
        )}

        {data.fecha_actualizacion ? (
          <p className="font-lato mt-8 text-xs font-semibold uppercase tracking-widest text-offwhite/40">
            Actualizado: {data.fecha_actualizacion}
          </p>
        ) : null}
      </div>
    </div>
  );
}
