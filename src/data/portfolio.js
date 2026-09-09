export const personalInfo = {
  name: "Chau Nguyen Khanh Trinh",
  title: "Intern Software Engineer",
  titles: [
    "Java Backend Developer",
    "Fullstack Developer",
    "Spring Boot Enthusiast",
    "Software Engineering Student",
  ],
  summary:
    "Motivated Software Engineering student with strong foundation in Java Core, OOP, Spring Boot, RESTful APIs, and SQL. Seeking a Java Backend or Fullstack Internship opportunity to improve technical skills, gain real-world experience, and contribute to professional software development. Capable of working across the stack with React and Node.js.",
  phone: "(+84) 832 446 546",
  email: "khantrinh293@gmail.com",
  github: "https://github.com/kahnhtrinh",
  githubUsername: "kahnhtrinh",
  location: "Ho Chi Minh City, Vietnam",
  stats: [
    { label: "Projects Completed", value: 2, suffix: "+" },
    { label: "Months Backend Exp.", value: 3, suffix: "+" },
    { label: "Technologies Used", value: 10, suffix: "+" },
    { label: "GPA", value: 3.16, suffix: "/4.0", decimal: true },
  ],
};

export const skills = [
  {
    category: "Backend & Messaging",
    color: "blue",
    items: [
      "Java", "Spring Boot", "Spring Security", "JPA/Hibernate",
      "Node.js", "Express.js", "Python", "RabbitMQ",
    ],
  },
  {
    category: "Frontend & Mobile",
    color: "cyan",
    items: ["React", "HTML/CSS", "JavaScript", "Flutter/Dart"],
  },
  {
    category: "Database & Caching",
    color: "purple",
    items: ["PostgreSQL", "MongoDB", "SQL Server", "Redis"],
  },
  {
    category: "Architecture & Core",
    color: "pink",
    items: [
      "Microservices", "RESTful API", "OOP",
      "Design Patterns", "Database Design", "JWT Security",
    ],
  },
  {
    category: "Tools & DevOps",
    color: "green",
    items: ["Docker", "Git", "GitHub", "Postman", "Swagger", "IntelliJ IDEA", "VS Code"],
  },
  {
    category: "AI Skills",
    color: "yellow",
    items: ["Prompt Engineering", "ChatGPT", "Gemini", "Claude", "DeepSeek"],
  },
];

export const projects = [
  {
    id: 1,
    title: "NamViet WMS",
    subtitle: "Warehouse Management System",
    type: "Real-world Project",
    role: "Backend Developer",
    period: "Sep. 2025 – Nov. 2025",
    description:
      "A warehouse management system handling inventory, import/export transactions, purchase requests, sales orders, quotations, suppliers, and customers.",
    highlights: [
      "Designed and developed RESTful APIs for warehouse transactions, purchase requests, goods receipts, sales orders, and dashboard statistics.",
      "Implemented JWT authentication, role-based authorization (RBAC), request validation, DTO mapping, and service-layer business logic.",
      "Collaborated in a team environment adhering to API design standards and Git-based workflows.",
    ],
    technologies: [
      "Java", "Spring Boot", "Spring Security", "Spring Data JPA",
      "PostgreSQL", "JWT", "WebSocket", "Docker", "Swagger",
    ],
    github: "https://github.com/kahnhtrinh/NamViet-WMS",
    color: "blue",
  },
  {
    id: 2,
    title: "Rental P2P",
    subtitle: "Peer-to-Peer Rental Application",
    type: "Personal Project",
    role: "Fullstack Developer",
    period: "Dec. 2025 – May 2026",
    description:
      "A peer-to-peer rental platform allowing users to post items for rent, make requests, process payments, sign contracts, and chat with partners.",
    highlights: [
      "Developed REST APIs for authentication, item management, rental lifecycle tracking, payment processing, contract signing, and chat/review systems.",
      "Engineered mobile client in Flutter for browsing, real-time status tracking, contract signing, and in-app notifications.",
      "Integrated VNPay payment gateway, Cloudinary image hosting, and JWT-based role-based access control.",
    ],
    technologies: [
      "Node.js", "Express.js", "MongoDB", "Mongoose",
      "Flutter/Dart", "React", "VNPay", "Cloudinary", "JWT",
    ],
    github: "https://github.com/kahnhtrinh/Rental-P2P-MVP",
    color: "purple",
  },
];

export const education = [
  {
    school: "Ton Duc Thang University",
    degree: "Major: Software Development",
    period: "2022 – 2026",
    location: "Ho Chi Minh City, Vietnam",
    gpa: "3.16 / 4.0",
    highlight: false,
  },
  {
    school: "Chinese Culture University",
    degree: "Certificate of Attendance – Dept. of Information Technology",
    period: "Jul. 2025 – Aug. 2025",
    location: "Taipei, Taiwan",
    note: "Exchange Program (72-hour IT Study Program)",
    highlight: true,
  },
];

export const certificates = [
  {
    name: "Certificate of Attendance – Chinese Culture University",
    issuer: "72-hour IT Study Program",
    date: "Aug. 2025",
  },
  {
    name: "ChatGPT Prompt Engineering for Developers",
    issuer: "DeepLearning.AI",
    date: "2026",
  },
  {
    name: "Agile & Scrum Methodology",
    issuer: "Techbase Viet Nam",
    date: "",
  },
  {
    name: "Professional Communication Skills",
    issuer: "TopSkills Vietnam",
    date: "",
  },
  {
    name: "English – IELTS 5.5",
    issuer: "",
    date: "",
  },
];

export const awards = [
  {
    title: "University-level Scientific Research Award",
    date: "2026",
    icon: "🏆",
  },
  {
    title: "Gold Medal – University Swimming Club Competition",
    date: "Mar. 2023",
    icon: "🥇",
  },
];
