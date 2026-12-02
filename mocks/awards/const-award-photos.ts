import type { AwardPhoto } from "./interface-award-photo";

export const AWARDS_PHOTOS: AwardPhoto[] = [
  { id: "1", year: "2015", url: "/assets/awards-photo-1.jpg", aspect: "aspect-[4/5]" },
  { id: "2", year: "2015", url: "/assets/awards-photo-2.jpg", aspect: "aspect-[16/9]" },
  { id: "3", year: "2014", url: "/assets/awards-photo-3.jpg", aspect: "aspect-square" },
  { id: "4", year: "2014", url: "/assets/awards-photo-4.jpg", aspect: "aspect-[4/5]" },
  { id: "5", year: "2013", url: "/assets/awards-photo-5.jpg", aspect: "aspect-[3/4]" },
  { id: "6", year: "2013", url: "/assets/awards-photo-6.jpg", aspect: "aspect-[16/9]" },
  { id: "7", year: "2012", url: "/assets/awards-photo-7.jpg", aspect: "aspect-square" },
  { id: "8", year: "2012", url: "/assets/awards-photo-8.jpg", aspect: "aspect-[4/5]" },
  { id: "9", year: "2011", url: "/assets/awards-photo-9.jpg", aspect: "aspect-[16/9]" },
  { id: "10", year: "2011", url: "/assets/awards-photo-10.jpg", aspect: "aspect-[3/4]" },
  { id: "11", year: "2010", url: "/assets/awards-photo-11.jpg", aspect: "aspect-square" },
  { id: "12", year: "2010", url: "/assets/awards-photo-12.jpg", aspect: "aspect-[4/5]" },
  { id: "13", year: "2009", url: "/assets/awards-photo-13.jpg", aspect: "aspect-[16/9]" },
  { id: "14", year: "2009", url: "/assets/awards-photo-14.jpg", aspect: "aspect-[3/4]" },
  { id: "15", year: "2008", url: "/assets/awards-photo-15.jpg", aspect: "aspect-square" },
  { id: "16", year: "2008", url: "/assets/awards-photo-16.jpg", aspect: "aspect-[4/5]" },
  { id: "17", year: "2007", url: "/assets/awards-photo-17.jpg", aspect: "aspect-[16/9]" },
  { id: "18", year: "2007", url: "/assets/awards-photo-18.jpg", aspect: "aspect-[3/4]" },
  { id: "19", year: "2006", url: "/assets/awards-photo-19.jpg", aspect: "aspect-square" },
  { id: "20", year: "2006", url: "/assets/awards-photo-20.jpg", aspect: "aspect-[4/5]" },
];

/** One photo per year (max 15) for the "Todos" collage, newest year first. */
export const AWARDS_COLLAGE_PHOTOS: AwardPhoto[] = [...AWARDS_PHOTOS]
  .sort((a, b) => Number(b.year) - Number(a.year))
  .filter((photo, index, list) => list.findIndex((item) => item.year === photo.year) === index)
  .slice(0, 15);

export const AWARDS_MOCK_YEARS: string[] = Array.from(
  new Set(AWARDS_PHOTOS.map((photo) => photo.year)),
).sort((a, b) => Number(b) - Number(a));
