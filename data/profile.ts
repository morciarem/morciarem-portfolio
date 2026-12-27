export const profile = {
  name: "Morci Arem",
  title: "Software Engineer | Backend & Full-Stack Development | Cybersecurity Enthusiast",
  location: "Passau, Germany",
  degree: "M.Sc. Computer Science",
  university: "University of Passau",
  semester: "Fifth semester",
  availability: "Available for Werkstudent Softwareentwicklung or Cybersecurity opportunities",
  availabilityDetails: "Up to 20 hours per week during the semester",
  introduction:
    "Computer Science Master's student interested in backend engineering, full-stack application development, and secure software engineering.",
  email: "morciarem@gmail.com",
  links: {
    github: "https://github.com/morciarem",
    linkedin: "https://www.linkedin.com/in/morci-arem-796114301/",
    cvRequest:
      "mailto:morciarem@gmail.com?subject=Request%20for%20CV",
  },
  education: [
    {
      degree: "M.Sc. Computer Science",
      institution: "University of Passau",
      semester: "Fifth semester",
      year: "2024 - Expected 2028",
      location: "Passau, Germany",
    },
    {
      degree: "ICT Engineering",
      institution: "Higher School of Communication of Tunis (SUP'COM)",
      year: "2022 - 2024",
      semester: null,
      location: "Tunis, Tunisia",
    },
    {
      degree: "Pre-engineering in Technology",
      institution: "Preparatory Institute of Engineering Studies of Sfax (IPEIS)",
      year: "2020 - 2022",
      semester: null,
      location: "Sfax, Tunisia",
    }
  ],
  skillGroups: [
    {
      title: "Programming languages",
      skills: ["TypeScript", "Python", "Java", "C", "C++"],
    },
    {
      title: "Frontend",
      skills: ["React", "TypeScript"],
    },
    {
      title: "Backend & data",
      skills: [
        "Node.js",
        "Python",
        "FastAPI",
        "Cloudflare Workers",
        "SQL",
        "PostgreSQL",
        "Neon",
      ],
    },
    {
      title: "Security & systems",
      skills: [
        "Application security",
        "Kali Linux",
        "Nmap",
        "Metasploit",
        "VirtualBox",
        "Wireshark",
        "YARA",
      ],
    },
  ],
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "B2/C1" },
    { name: "French", level: "B2" },
    { name: "German", level: "A2" },
  ],
} as const;
