export type DocumentItem = {
  id: string;
  title: string;
  description: string;
  href: string;
  fileType: string;
  fileSize?: string;
};

export type DocumentsContent = {
  intro: string;
  items: DocumentItem[];
};

export const DOCUMENTS: DocumentsContent = {
  intro: "Download my CV as a PDF.",
  items: [
    {
      id: "resume",
      title: "Download CV",
      description:
        "Curriculum vitae — experience, education, skills, and selected projects.",
      href: "/resume.pdf",
      fileType: "PDF",
      fileSize: "~300 KB",
    },
  ],
};
