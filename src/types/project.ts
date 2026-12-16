export interface Project {
  id: number;
  title: string;
  category: string;
  shortDescription: string;
  longDescription: string;
  technologies: string[];
}

export interface Skill {
  id: number;
  name: string;
  category: string;
}