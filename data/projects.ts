export interface PortfolioProject {
  name: string;
  category: string;
  description: string;
  technologies: string[];
  previewLabel: string;
  previewItems: string[];
  visual: "api" | "analysis-lab" | "landing-page";
  github?: string;
  demo?: {
    href: string;
    label: string;
  };
  status?: string;
  featured?: boolean;
}

export const projects: PortfolioProject[] = [
  {
    name: "Confirmi",
    category: "Backend · Inventory management",
    description:
      "A work-in-progress FastAPI backend with owner signup, email verification, login, rate limiting, and APIs for store, product, and warehouse management. The repository includes backend tests.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    previewLabel: "API request flow",
    previewItems: ["Store owner", "FastAPI", "PostgreSQL"],
    visual: "api",
    github: "https://github.com/morciarem/confirmi",
    status: "Work in progress",
    featured: true,
  },
  {
    name: "Malware Analysis Home Lab",
    category: "Security · Analysis lab",
    description:
      "A documented VirtualBox lab using Windows and REMnux virtual machines for static and dynamic analysis, Wireshark traffic inspection, and YARA rule work.",
    technologies: ["VirtualBox", "REMnux", "Wireshark", "YARA"],
    previewLabel: "Isolated virtual lab",
    previewItems: ["VirtualBox lab", "Windows VM", "REMnux VM"],
    visual: "analysis-lab",
    github: "https://github.com/morciarem/Malware-Analysis-Home-Lab",
  },
  {
    name: "SaaS Landing Page",
    category: "Frontend · Web application",
    description:
      "A Next.js and TypeScript landing-page project composed of hero, features, pricing, FAQ, and footer sections.",
    technologies: ["Next.js", "TypeScript", "React"],
    previewLabel: "Page structure",
    previewItems: ["Hero", "Features", "Pricing", "FAQ"],
    visual: "landing-page",
    github: "https://github.com/morciarem/SaaS-landing-page",
  },
  {
    name: "Penetration Testing Lab",
    category: "Cybersecurity · Penetration testing",
    description:
      "An isolated VirtualBox lab using Kali Linux and Metasploitable 2 to practice network and service enumeration and vulnerability assessment. Documented the security testing workflow in a controlled environment.",
    technologies: [
      "Kali Linux",
      "Metasploitable 2",
      "VirtualBox",
      "Nmap",
      "Metasploit",
      "Hydra",
      "Nikto",
      "Netcat",
    ],
    previewLabel: "Isolated security lab",
    previewItems: [
      "Kali Linux",
      "Metasploitable 2",
      "Network assessment",
    ],
    visual: "analysis-lab",
    github:
      "https://github.com/morciarem/Penetration-testing-lab-with-Kali-Linux-on-Metasploitable-2",
    featured: true,
  },
  {
    name: "Sales & Expenses Management Platform",
    category: "Full-stack · Business management",
    description:
      "A full-stack business management platform built and deployed for two real businesses. Developed an admin dashboard to manage sales, payments, expenses, and invoicing, replacing manual paper-based records with a centralized digital workflow. Built a serverless backend using Cloudflare Workers and Neon PostgreSQL, eliminating the need to maintain traditional servers. Now used daily, saving approximately 6 hours of manual work per week.",
    technologies: [
      "React",
      "Node.js",
      "Cloudflare Workers",
      "Neon",
      "PostgreSQL",
    ],
    previewLabel: "Business management workflow",
    previewItems: [
      "Sales management",
      "Payment tracking",
      "Expense management",
      "Invoicing",
      "Business dashboard",
    ],
    visual: "api",
    demo: {
      href: "https://drive.google.com/file/d/1hNX-6fFhv_xXkzABZCPv6EsGh4mx00QI/view",
      label: "Walkthrough video",
    },
    status: "Live · Used by 2 businesses",
    featured: true,
  },
];
