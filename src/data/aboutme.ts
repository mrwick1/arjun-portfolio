export interface AboutMe {
  name: string;
  title: string;
  institution: string;
  description: string;
  email: string;
  imageUrl?: string;
  blogUrl?: string;
  cvUrl?: string;
  googleScholarUrl?: string;
  twitterUsername?: string;
  githubUsername?: string;
  linkedinUsername?: string;
  funDescription?: string;
  secretDescription?: string;
  altName?: string;
  institutionUrl?: string;
  skills?: string[];
  skillCategories?: { category: string; skills: string[] }[];
}

export const aboutMe: AboutMe = {
  name: "Arjun",
  title: "Senior Frontend Engineer",
  institution: "Qilin Labs",
  description:
    "Frontend engineer who obsesses over performance and clean architecture. I've spent the last 4+ years building with React and TypeScript — leading migrations that cut page load times by 60%, trimming bundles by 70%, and turning slow pages into fast ones. Currently shaping the frontend at Qilin Labs.",
  email: "03arjunkr@gmail.com",
  // imageUrl: "https://github.com/mrwick1.png",
  googleScholarUrl: undefined,
  githubUsername: "mrwick1",
  linkedinUsername: "arjunp-software-engineer",
  twitterUsername: "03arjunkr",
  blogUrl: undefined,
  cvUrl: "/assets/Arjun P - Senior Frontend Engineer.pdf",
  skillCategories: [
    { category: "Frontend", skills: ["React", "Next.js", "TypeScript", "Redux Toolkit", "React Query"] },
    { category: "UI", skills: ["Tailwind", "MUI", "Shadcn"] },
    { category: "Backend", skills: ["Node.js", "Express", "PostgreSQL"] },
    { category: "Testing", skills: ["Jest", "React Testing Library", "Cypress"] },
    { category: "Tools", skills: ["Git", "Docker", "Vite/Webpack"] },
  ],
  skills: [
    "React", "Next.js", "TypeScript", "Redux Toolkit", "React Query",
    "Tailwind", "MUI", "Shadcn",
    "Node.js", "Express", "PostgreSQL",
    "Jest", "React Testing Library", "Cypress",
    "Git", "Docker", "Vite/Webpack",
  ],
};
