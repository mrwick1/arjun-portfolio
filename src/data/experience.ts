export interface Experience {
  date: string;
  title: string;
  company: string;
  description?: string | string[];
  advisor?: string;
  manager?: string;
  companyUrl?: string;
}

export const experienceData: Experience[] = [
  {
    date: "Aug 2024 - Present",
    title: "Senior Frontend Engineer",
    company: "Qilin Labs",
    description: [
      "Own frontend architecture and technical direction for a large-scale React/Next.js education platform.",
      "Led migration from CRA to Next.js (SSR/SSG), reducing page load time by 60% and significantly improving SEO.",
      "Optimized bundle size by 70% through code splitting, lazy loading, and dependency cleanup.",
      "Improved Lighthouse performance scores from ~60 to 90+ across core pages.",
      "Drove UX overhaul and migrated UI system from MUI to Shadcn; established code reviews, sprint planning, and engineering standards.",
      "Contributed minor features and bug fixes to a React Native mobile app.",
    ],
  },
  {
    date: "Mar 2023 - Sept 2024",
    title: "Software Engineer",
    company: "Hubspire Corp",
    description: [
      "Refactored legacy frontend architecture, improving performance and stability by 40%.",
      "Built scalable React + TypeScript + GraphQL applications with optimized caching and data fetching.",
      "Designed reusable component system (MUI/Shadcn) to accelerate feature delivery and maintain consistency.",
      "Led technology and architectural decisions for new initiatives and long-term scalability.",
      "Mentored 3+ developers, led code reviews, and established best practices that improved team velocity.",
    ],
  },
  {
    date: "Feb 2022 - Mar 2023",
    title: "React JS Developer",
    company: "Woxro Technology Solutions",
    description: [
      "Developed banking and e-commerce applications with secure payment gateway integrations used by 5k+ users.",
      "Built scalable React UIs with robust validation and error handling, improving reliability and reducing runtime issues.",
    ],
  },
  {
    date: "July 2021 - Feb 2022",
    title: "Web Developer",
    company: "Limenzy Technologies",
    description: [
      "Maintained legacy WordPress projects and delivered responsive, production-ready UI from Figma/Adobe designs.",
    ],
  },
];
