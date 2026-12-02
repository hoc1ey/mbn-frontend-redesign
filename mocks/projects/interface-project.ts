export type ProjectCategory = "Cultural" | "Social";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  location: string;
  description: string;
  image: string;
}
