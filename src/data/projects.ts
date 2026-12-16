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
    shortDescription: "Page structure built with semantic tags, navigation links, lists, and a basic form.",
    longDescription:
      "Exercise focused on clean document structure, heading hierarchy, accessible labels, and route setup in Next.js App Router.",
    technologies: ["Next.js", "HTML5", "TypeScript"],
  },
  {
    id: 2,
    title: "Selectors and States Practice",
    category: "CSS & Box Model",
    shortDescription: "Styling rules demonstrating selectors, specificity, cascade, and hover/focus states.",
    longDescription:
      "Practice layout exploring how CSS cascade, inheritance, pseudo-classes, and interactive element states work together.",
    technologies: ["CSS3", "TypeScript"],
  },
  {
    id: 3,
    title: "Typography and Custom Properties",
    category: "CSS & Box Model",
    shortDescription: "Spacing, borders, contrast, and CSS custom properties for consistent visual hierarchy.",
    longDescription:
      "Layout experiment using custom CSS variables, readable line lengths, and box-sizing rules for predictable spacing.",
    technologies: ["CSS Custom Properties", "CSS3", "Next.js"],
  },
  {
    id: 4,
    title: "Flexbox and Grid Cards",
    category: "Flexbox & Grid",
    shortDescription: "Multi-card layout combining Flexbox alignment with CSS Grid tracks and gaps.",
    longDescription:
      "Comparison and practical use of one-dimensional Flexbox toolbars/rows and two-dimensional CSS Grid card collections.",
    technologies: ["CSS Grid", "Flexbox", "Next.js"],
  },
  {
    id: 5,
    title: "Mobile-First Responsive Page",
    category: "Responsive Design",
    shortDescription: "Responsive layout tested across 360px, 768px, and 1280px widths without horizontal scroll.",
    longDescription:
      "Adaptation of sections, navigation, and cards from small mobile screens up to tablet and desktop viewports.",
    technologies: ["Responsive Design", "CSS", "Next.js"],
  },
  {
    id: 6,
    title: "Interactive State Components",
    category: "React & Tailwind",
    shortDescription: "Reusable React components with typed props, state filtering, and modal details.",
    longDescription:
      "Implementation of interactive UI state using useState, typed interfaces, conditional rendering, and modal dialogs.",
    technologies: ["React", "TypeScript", "Next.js"],
  },
  {
    id: 7,
    title: "Utility-First UI Section",
    category: "React & Tailwind",
    shortDescription: "Interface built with Tailwind CSS utilities, responsive prefixes, and focus states.",
    longDescription:
      "Practical application of utility classes, responsive breakpoints, and focus-visible styling across UI controls.",
    technologies: ["Tailwind CSS", "React", "TypeScript"],
  },
];