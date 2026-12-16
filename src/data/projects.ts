import { Project } from "@/types/project";

export const categories: string[] = [
  "HTML & Next.js",
  "CSS & Box Model",
  "Flexbox & Grid",
  "Responsive Design",
  "React & Tailwind",
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Semantic Page Layout",
    category: "HTML & Next.js",
    shortDescription: "A page with semantic HTML tags, navigation, lists and a form.",
    longDescription:
      "Built a clean HTML structure with proper headings, semantic tags, and Next.js App Router.",
    technologies: ["Next.js", "HTML5", "TypeScript"],
  },
  {
    id: 2,
    title: "Selectors and States Practice",
    category: "CSS & Box Model",
    shortDescription: "CSS selectors, hover and focus states practice.",
    longDescription:
      "Learned how CSS selectors, cascade, inheritance and pseudo-classes work together.",
    technologies: ["CSS3", "TypeScript"],
  },
  {
    id: 3,
    title: "Typography and Custom Properties",
    category: "CSS & Box Model",
    shortDescription: "Spacing, borders, colors and CSS variables.",
    longDescription:
      "Used CSS custom properties for colors and spacing, practiced typography and contrast.",
    technologies: ["CSS Custom Properties", "CSS3", "Next.js"],
  },
  {
    id: 4,
    title: "Flexbox and Grid Cards",
    category: "Flexbox & Grid",
    shortDescription: "Card layout with Flexbox and CSS Grid.",
    longDescription:
      "Used Flexbox for alignment and CSS Grid for the card layout - understood when to use each.",
    technologies: ["CSS Grid", "Flexbox", "Next.js"],
  },
  {
    id: 5,
    title: "Mobile-First Responsive Page",
    category: "Responsive Design",
    shortDescription: "Responsive layout for mobile, tablet and desktop.",
    longDescription:
      "Made the layout work on 360px, 768px and 1280px screens without horizontal scrolling.",
    technologies: ["Responsive Design", "CSS", "Next.js"],
  },
  {
    id: 6,
    title: "Interactive State Components",
    category: "React & Tailwind",
    shortDescription: "React components with state, filtering and a modal.",
    longDescription:
      "Built interactive components with useState, typed props, conditional rendering and a modal dialog.",
    technologies: ["React", "TypeScript", "Next.js"],
  },
  {
    id: 7,
    title: "Utility-First UI Section",
    category: "React & Tailwind",
    shortDescription: "UI built with Tailwind CSS utility classes.",
    longDescription:
      "Practiced using Tailwind utility classes, responsive prefixes and focus-visible states.",
    technologies: ["Tailwind CSS", "React", "TypeScript"],
  },
];