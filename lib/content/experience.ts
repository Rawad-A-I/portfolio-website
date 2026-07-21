export type ExperienceEntry = {
  period: string;
  role: string;
  company: string;
  description: string;
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    period: "Jun 2026 – Present",
    role: "Internship",
    company: "BMB Group",
    description: "Professional internship experience.",
  },
  {
    period: "2025 – Present",
    role: "Freelance Software Engineer",
    company: "A2Z Mart (Contract)",
    description:
      "Own and ship a production Django/PostgreSQL retail platform used daily by a live business — ecommerce, employee workflows, inventory, and accounting tooling. Full ownership of Dockerized infrastructure and cloud deployment.",
  },
  {
    period: "",
    role: "IT Support Technician",
    company: "Pharmacy",
    description:
      "Maintained legacy pharmacy information systems, keeping dispensing and patient-record workflows running without downtime.",
  },
];
