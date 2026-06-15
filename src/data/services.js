export const services = [
  {
    id: 1,
    icon: "🎨",
    tag: "Frontend",
    title: "Frontend Development",
    description:
      "Building modern, responsive and interactive user interfaces using React, Next.js, and Tailwind CSS. Focused on performance, accessibility, and smooth user experience across all devices.",
    included: [
      "Responsive UI Design",
      "React / Next.js Applications",
      "Tailwind CSS Styling",
    ],
    technologies: {
      frameworks: ["React", "Next.js"],
      styling: ["Tailwind CSS", "SCSS"],
      state: ["Context API", "Redux"],
      tools: ["Vite", "Webpack"],
    },
    process: [
      { step: "01", title: "Planning", desc: "Requirement analysis and UI planning" },
      { step: "02", title: "Design", desc: "Wireframes and UI/UX design" },
    ],
    industries: ["E-commerce", "SaaS", "Education"],
  },

  {
    id: 2,
    icon: "⚙️",
    tag: "Backend",
    title: "Backend Development",
    description:
      "Developing scalable and secure backend systems using Node.js, Express, and NestJS. Includes REST APIs, authentication, and performance optimization.",
    included: ["REST APIs", "Authentication System", "Server Logic"],
    technologies: {
      frameworks: ["Node.js", "Express", "NestJS"],
      styling: [],
      state: [],
      tools: ["Postman", "Docker"],
    },
    process: [
      { step: "01", title: "Architecture", desc: "Backend structure design" },
      { step: "02", title: "Development", desc: "API development and testing" },
    ],
    industries: ["SaaS", "Fintech", "Web Apps"],
  },

  {
    id: 3,
    icon: "🗄️",
    tag: "Database",
    title: "Database Management",
    description:
      "Designing and optimizing databases for high performance using MongoDB, PostgreSQL, MySQL, and Supabase. Focus on data modeling, scalability, and real-time systems.",
    included: [
      "Database Design",
      "Data Optimization",
      "Real-time Sync",
    ],
    technologies: {
      frameworks: [],
      styling: [],
      state: [],
      tools: ["MongoDB", "PostgreSQL", "MySQL", "Supabase"],
    },
    process: [
      { step: "01", title: "Modeling", desc: "Database schema design" },
      { step: "02", title: "Optimization", desc: "Performance tuning" },
    ],
    industries: ["E-commerce", "SaaS", "Analytics"],
  },
];