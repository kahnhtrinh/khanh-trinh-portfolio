export const personalInfo = {
  name: "Chau Nguyen Khanh Trinh",
  title: "Game Builder Intern",
  titles: [
    "Unity Game Developer",
    "Gameplay Programmer",
    "Mobile Game Builder",
    "Software Engineering Student",
  ],
  summary:
    "Game Development-focused Software Engineering student with hands-on experience building gameplay systems and mobile games in Unity (C#). Focused on gameplay programming, system design, and game feel, with playable projects including a mobile survivor-like game and an AR book application. Seeking a Game Builder Intern role to contribute to real products and grow under experienced developers.",
  phone: "(+84) 832 446 546",
  email: "khantrinh293@gmail.com",
  github: "https://github.com/kahnhtrinh",
  githubUsername: "kahnhtrinh",
  location: "Ho Chi Minh City, Vietnam",
  stats: [
    { label: "Projects Completed", value: 5, suffix: "+" },
    { label: "Unity Games Built", value: 2, suffix: "" },
    { label: "Technologies Used", value: 10, suffix: "+" },
    { label: "GPA", value: 3.16, suffix: "/4.0", decimal: true },
  ],
};

export const skills = [
  {
    category: "Game Development",
    color: "orange",
    items: [
      "C#", "Unity (2D/3D)", "Vuforia AR", "Input System", "Tilemap", "Splines",
    ],
  },
  {
    category: "Gameplay Systems",
    color: "pink",
    items: [
      "Enemy AI (FSM)", "Upgrade & Evolution", "Game UI (HUD/Menu)",
      "Save/Load", "Object Pooling", "Coroutines", "Animator", "NavMesh",
    ],
  },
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
    id: 10,
    title: "Thach Sanh: Night of the Chan Tinh",
    subtitle: "Mobile Survivor-like Game",
    type: "Game Project",
    role: "Solo Developer",
    period: "Dec. 2026",
    description:
      "A survivor-like mobile game based on a Vietnamese folk tale, with 2 handmade stages, 2 bosses, level-up upgrades, weapon evolutions and meta progression.",
    highlights: [
      "Boss AI built as an enum-based FSM with telegraphed attacks, 8 attack patterns and a half-HP enrage phase.",
      "Enemy waves, level-up card drafts, weapon evolutions, permanent upgrades, daily missions and login rewards.",
      "Mobile UX: floating joystick, haptics via Android JNI, object pooling; tested on a real Android device.",
    ],
    technologies: ["Unity 6", "C#", "Input System", "Tilemap", "Android"],
    github: "https://github.com/kahnhtrinh/ThachSanh-Survivor",
    color: "orange",
  },
  {
    id: 11,
    title: "The Odyssey",
    subtitle: "AR Picture Book",
    type: "Game Project",
    role: "Unity Developer (Team, Group 6)",
    period: "Jul. 2025 – Aug. 2025",
    description:
      "An augmented reality book: scanning each printed page plays an animated 3D space story on top of it.",
    highlights: [
      "Vuforia image tracking shows each scene and resets it when its page is found again.",
      "Story beats chained from Animator states with coroutines; ships move along Splines and NavMesh.",
      "Sounds and particles triggered by animation events; built and shipped as an Android app.",
    ],
    technologies: ["Unity 2022", "C#", "Vuforia", "Splines", "NavMesh", "Android"],
    github: "https://github.com/kahnhtrinh/TheOdyssey-ARBook",
    demo: "https://youtu.be/DpZ9PWBhm9I",
    color: "pink",
  },
  {
    id: 12,
    title: "Bus Ticket Booking System",
    subtitle: "C# Web Application",
    type: "Team Project",
    role: "Developer (Team of 2)",
    period: "Sep. 2024 – Nov. 2024",
    description:
      "A C# ASP.NET MVC web app for booking bus tickets with customer, staff and admin areas.",
    highlights: [
      "Trip search and a double-decker seat map for choosing seats.",
      "Management pages for routes, trips, buses, drivers and tickets.",
    ],
    technologies: ["C#", "ASP.NET MVC 5", "Razor", "Entity Framework"],
    github: "https://github.com/quocthinhthan/BUS_.NET_MVC",
    color: "blue",
  },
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
