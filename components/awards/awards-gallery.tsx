import Image from "next/image";

import type {
  AwardGaleria,
  AwardGala,
} from "@/interfaces/awards/interface-award-gala";

export interface AwardGalleryItem {
  id: string;
  url: string;
  alt: string;
  tag?: string;
}

interface AwardsGalleryProps {
  items: AwardGalleryItem[];
  className?: string;
}

type CollageBlockKind = "solo" | "duo" | "trio" | "quad";

interface CollageBlock {
  kind: CollageBlockKind;
  start: number;
  count: number;
  feature: "left" | "right";
}

const BLOCK_SIZES: Record<CollageBlockKind, number> = {
  solo: 1,
  duo: 2,
  trio: 3,
  quad: 4,
};

const RECIPES: Record<number, CollageBlockKind[]> = {
  1: ["solo"],
  2: ["duo"],
  3: ["trio"],
  4: ["quad"],
  5: ["trio", "duo"],
  6: ["trio", "trio"],
  7: ["trio", "quad"],
  8: ["trio", "trio", "duo"],
  9: ["trio", "trio", "trio"],
  10: ["trio", "trio", "quad"],
  11: ["trio", "quad", "quad"],
  12: ["trio", "trio", "trio", "trio"],
  13: ["trio", "trio", "trio", "quad"],
  14: ["trio", "trio", "quad", "quad"],
  15: ["trio", "trio", "trio", "trio", "trio"],
};

function getRecipe(total: number): CollageBlockKind[] {
  const recipe = RECIPES[total];
  if (recipe) return recipe;
  if (total <= 0) return [];

  const blocks: CollageBlockKind[] = [];
  let remaining = total;

  while (remaining > 4) {
    blocks.push("quad");
    remaining -= 4;
  }

  blocks.push(
    remaining === 1
      ? "solo"
      : remaining === 2
        ? "duo"
        : remaining === 3
          ? "trio"
          : "quad",
  );

  return blocks;
}

function buildBlocks(total: number): CollageBlock[] {
  let start = 0;
  let featureIndex = 0;

  return getRecipe(total).map((kind) => {
    const feature = featureIndex % 2 === 0 ? "left" : "right";
    if (kind === "trio" || kind === "quad") featureIndex += 1;

    const block: CollageBlock = {
      kind,
      start,
      count: BLOCK_SIZES[kind],
      feature,
    };

    start += block.count;
    return block;
  });
}

export function AwardsGallery({
  items,
  className = "mt-12",
}: AwardsGalleryProps) {
  if (items.length === 0) return null;

  return (
    <div className={`flex flex-col gap-3 sm:gap-4 ${className}`}>
      {buildBlocks(items.length).map((block) => (
        <CollageBlockView
          key={`${block.kind}-${block.start}`}
          block={block}
          items={items}
        />
      ))}
    </div>
  );
}

export function buildCollageItemsFromGaleria(
  galeria: AwardGaleria,
): AwardGalleryItem[] {
  return galeria.galeria.map((item, index) => ({
    id: `${item.id_edicion}-${index}`,
    url: item.foto,
    alt: item.alt,
    tag: `Gala ${item.anio}`,
  }));
}

export function buildYearItemsFromGala(gala: AwardGala): AwardGalleryItem[] {
  return gala.fotos.map((foto, index) => ({
    id: `${gala.id}-${index}`,
    url: foto,
    alt: `${gala.alt} — foto ${index + 1}`,
    tag: `Gala ${gala.anio}`,
  }));
}

export function buildDetailItemsFromGala(gala: AwardGala): AwardGalleryItem[] {
  return gala.fotos.map((foto, index) => ({
    id: `${gala.id}-${index}`,
    url: foto,
    alt: `${gala.alt} — foto ${index + 1}`,
  }));
}

interface CollageBlockViewProps {
  block: CollageBlock;
  items: AwardGalleryItem[];
}

function CollageBlockView({ block, items }: CollageBlockViewProps) {
  const blockItems = items.slice(block.start, block.start + block.count);

  if (block.kind === "solo") {
    return (
      <div className="grid grid-cols-1">
        <CollageTile
          item={blockItems[0]}
          className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]"
          sizes="(max-width: 1400px) 100vw, 1400px"
        />
      </div>
    );
  }

  if (block.kind === "duo") {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:h-[480px] lg:grid-cols-12 lg:grid-rows-1 xl:h-[540px]">
        <CollageTile
          item={blockItems[0]}
          className="aspect-[4/5] sm:aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:h-full"
          sizes="(max-width: 1024px) 50vw, 58vw"
        />
        <CollageTile
          item={blockItems[1]}
          className="aspect-[4/5] sm:aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:h-full"
          sizes="(max-width: 1024px) 50vw, 42vw"
        />
      </div>
    );
  }

  if (block.kind === "trio") {
    const isLeft = block.feature === "left";

    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:h-[480px] lg:grid-cols-12 lg:grid-rows-2 xl:h-[540px]">
        <CollageTile
          item={blockItems[0]}
          className={`col-span-2 aspect-[16/9] lg:row-span-2 lg:aspect-auto lg:h-full ${
            isLeft
              ? "lg:col-span-8 lg:col-start-1"
              : "lg:col-span-8 lg:col-start-5"
          }`}
          sizes="(max-width: 1024px) 100vw, 66vw"
        />
        <CollageTile
          item={blockItems[1]}
          className={`aspect-square lg:col-span-4 lg:row-span-1 lg:aspect-auto lg:h-full ${
            isLeft
              ? "lg:col-start-9 lg:row-start-1"
              : "lg:col-start-1 lg:row-start-1"
          }`}
          sizes="(max-width: 1024px) 50vw, 33vw"
        />
        <CollageTile
          item={blockItems[2]}
          className={`aspect-square lg:col-span-4 lg:row-span-1 lg:aspect-auto lg:h-full ${
            isLeft
              ? "lg:col-start-9 lg:row-start-2"
              : "lg:col-start-1 lg:row-start-2"
          }`}
          sizes="(max-width: 1024px) 50vw, 33vw"
        />
      </div>
    );
  }

  const isLeft = block.feature === "left";

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:h-[480px] lg:grid-cols-12 lg:grid-rows-2 xl:h-[540px]">
      <CollageTile
        item={blockItems[0]}
        className={`col-span-2 aspect-[16/9] lg:row-span-2 lg:aspect-auto lg:h-full ${
          isLeft ? "lg:col-span-6 lg:col-start-1" : "lg:col-span-6 lg:col-start-7"
        }`}
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
      <CollageTile
        item={blockItems[1]}
        className={`aspect-square lg:col-span-3 lg:row-span-2 lg:aspect-auto lg:h-full ${
          isLeft ? "lg:col-start-7" : "lg:col-start-4"
        }`}
        sizes="(max-width: 1024px) 50vw, 25vw"
      />
      <CollageTile
        item={blockItems[2]}
        className={`aspect-square lg:col-span-3 lg:row-span-1 lg:aspect-auto lg:h-full ${
          isLeft
            ? "lg:col-start-10 lg:row-start-1"
            : "lg:col-start-1 lg:row-start-1"
        }`}
        sizes="(max-width: 1024px) 50vw, 25vw"
      />
      <CollageTile
        item={blockItems[3]}
        className={`col-span-2 aspect-[16/9] lg:col-span-3 lg:row-span-1 lg:aspect-auto lg:h-full ${
          isLeft
            ? "lg:col-start-10 lg:row-start-2"
            : "lg:col-start-1 lg:row-start-2"
        }`}
        sizes="(max-width: 1024px) 100vw, 25vw"
      />
    </div>
  );
}

interface CollageTileProps {
  item: AwardGalleryItem;
  className?: string;
  sizes: string;
}

function CollageTile({
  item,
  className = "",
  sizes,
}: CollageTileProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-offwhite/10 bg-black/40 shadow-sm ${className}`}
    >
      <Image
        src={item.url}
        alt={item.alt}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-90"
        sizes={sizes}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {item.tag ? (
        <div className="absolute bottom-4 left-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="rounded-sm bg-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-obsidian shadow-sm font-lato">
            {item.tag}
          </span>
        </div>
      ) : null}
    </div>
  );
}
