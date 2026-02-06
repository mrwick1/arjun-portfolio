export interface Certification {
  date: string;
  title: string;
  issuer: string;
  description?: string;
  link?: string;
  credentialId?: string;
}

export const certificationData: Certification[] = [
  {
    date: "Jun 2024",
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Coursera",
    description: "A comprehensive program covering the fundamentals of front-end web development.",
    link: "https://www.coursera.org/account/accomplishments/specialization/UDYH1AJVW459",
  },
];
