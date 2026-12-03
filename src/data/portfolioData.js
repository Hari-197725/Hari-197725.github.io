export const PROFILE = {
  name: 'Hariharan M N',
  initials: 'HM',
  avatarUrl: './profile.jpeg',
  role: 'Backend Software Developer',
  targetRole: 'Entry-Level Java Developer',
  coreFocus:
    'RESTful APIs · Layered Architecture · JPA / Hibernate · Swagger / OpenAPI',
  heroIntro:
    'Backend developer focused on clean architecture, secure APIs, and reliable server-side systems built to scale.',
  location: 'Madurai, Tamil Nadu - 625005',
  email: 'hariharansubbhia@gmail.com',
  phone: '+91 9894454432',
  phoneHref: 'tel:+919894454432',
  linkedin: 'https://linkedin.com/in/hariharanmn',
  github: 'https://github.com/Hari-197725',
  resumeUrl: './resume.pdf',
  languages: ['English', 'Tamil'],
  aboutParagraphs: [
    'Dedicated Backend Software Developer with a strong foundation in Java 17, Spring Boot, and relational database management (PostgreSQL).',
    'Experienced in designing scalable RESTful APIs, implementing secure authentication (Firebase), and utilizing layered architecture patterns. Adept at translating business requirements into robust, well-documented backend solutions.',
    'Seeking an entry-level Java Developer role to leverage expertise in the Spring ecosystem and deliver high-quality, efficient software.',
  ],
};

export const FEATURED_PROJECT = {
  id: 'bus-reservation',
  title: 'Bus Reservation System',
  status: 'In Progress',
  summary:
    'Developing a scalable Bus Reservation REST API using Spring Boot to manage buses, routes, passengers, bookings, and cancellations.',
  highlights: [
    {
      label: 'Auth & Security',
      text: 'Firebase Authentication and Admin SDK token verification for protected APIs.',
    },
    {
      label: 'Database & ORM',
      text: 'Relational schema design using PostgreSQL, Spring Data JPA, and Hibernate.',
    },
    {
      label: 'Booking Engine',
      text: 'Real-time seat availability checks, booking confirmations, and cancellations.',
    },
    {
      label: 'API Reliability',
      text: 'Layered Architecture, global custom exception handling, input validation, and Swagger/OpenAPI docs.',
    },
  ],
  architectureSpecs: [
    { label: 'API', value: 'RESTful Endpoints & Swagger / OpenAPI' },
    { label: 'AUTH', value: 'Firebase Auth & Admin SDK' },
    { label: 'DATA', value: 'PostgreSQL, JPA/Hibernate & Firestore' },
    { label: 'DESIGN', value: 'Layered Architecture & Global Validation' },
  ],
  tech: [
    'Java 17',
    'Spring Boot',
    'PostgreSQL',
    'Spring Data JPA',
    'Hibernate',
    'Firebase Auth',
    'Swagger / OpenAPI',
  ],
  extraTech: 'Maven · Lombok',
  repoUrl: 'https://github.com/Hari-197725/bus-management-system-spring-boot',
};

export const PROJECTS = [
  {
    id: 'task-management',
    title: 'Task Management System',
    context: 'Cognifyz · Java Intern',
    icon: 'list-checks',
    description:
      'Engineered a Task Management System featuring full CRUD operations and File I/O integration, ensuring 100% data persistence across application sessions.',
    tech: ['Java', 'CRUD Operations', 'File I/O', 'OOP'],
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/Hari-197725/CognifyzInternship',
      },
    ],
  },
  {
    id: 'banking-system',
    title: 'Banking System Module',
    context: 'Cognifyz · Java Intern',
    icon: 'landmark',
    description:
      'Developed a comprehensive Banking System module handling account management, secure deposits, withdrawals, and real-time balance inquiries with robust exception handling.',
    tech: ['Java', 'Exception Handling', 'OOP', 'Clean Code'],
    links: [
      {
        label: 'Source Code',
        url: 'https://github.com/Hari-197725/CognifyzInternship',
      },
    ],
  },
  {
    id: 'utilities',
    title: 'To-Do List & Java Utility Apps',
    context: 'Saiket Systems & Cognifyz',
    icon: 'terminal',
    description:
      'Implemented a To-Do List application using File I/O for local persistence alongside utility apps (Calculator, Number Guessing Game, Quiz, Temperature Converter, Number Patterns) applying OOP and DSA.',
    tech: ['Java', 'File I/O', 'DSA', 'OOP'],
    links: [
      {
        label: 'Saiket Repo',
        url: 'https://github.com/Hari-197725/SaiketSystems',
      },
      {
        label: 'Cognifyz Repo',
        url: 'https://github.com/Hari-197725/CognifyzInternship',
      },
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    accent: 'orange',
    items: [
      {
        name: 'Java 17',
        brand: 'orange-red',
        icon: 'coffee',
        summary:
          'Primary language for building the Bus Reservation REST API and Java internship applications at Cognifyz and Saiket Systems.',
        projectIds: ['bus-reservation', 'task-management', 'banking-system', 'utilities'],
      },
      {
        name: 'SQL',
        brand: 'blue',
        icon: 'database',
        summary:
          'Used to structure and query relational database schemas alongside PostgreSQL and Hibernate ORM.',
        projectIds: ['bus-reservation'],
      },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    accent: 'emerald',
    items: [
      {
        name: 'Spring Boot',
        brand: 'spring',
        icon: 'leaf',
        summary:
          'Core framework powering the Bus Reservation System REST API for managing buses, routes, passengers, bookings, and cancellations.',
        projectIds: ['bus-reservation'],
      },
      {
        name: 'Spring Data JPA',
        brand: 'spring',
        icon: 'layers',
        summary:
          'Implements the repository and persistence layer over PostgreSQL in the Bus Reservation System.',
        projectIds: ['bus-reservation'],
      },
      {
        name: 'Hibernate ORM',
        brand: 'amber',
        icon: 'blocks',
        summary:
          'Handles object-relational mapping and efficient data retrieval with PostgreSQL and Spring Data JPA.',
        projectIds: ['bus-reservation'],
      },
      {
        name: 'Lombok',
        brand: 'crimson',
        icon: 'sparkles',
        summary:
          'Reduces boilerplate in Java models and DTOs within the Bus Reservation System backend.',
        projectIds: ['bus-reservation'],
      },
    ],
  },
  {
    title: 'API Development',
    accent: 'cyan',
    items: [
      {
        name: 'RESTful APIs',
        brand: 'cyan',
        icon: 'webhook',
        summary:
          'Designed scalable REST endpoints for bus, route, passenger, booking, and cancellation workflows.',
        projectIds: ['bus-reservation'],
      },
      {
        name: 'CRUD Operations',
        brand: 'cyan',
        icon: 'repeat',
        summary:
          'Built full create, read, update, and delete workflows in the Bus Reservation API and Task Management System.',
        projectIds: ['bus-reservation', 'task-management'],
      },
      {
        name: 'Jakarta Bean Validation',
        brand: 'indigo',
        icon: 'shield-check',
        summary:
          'Validates incoming API requests alongside global custom exception handling to ensure API reliability.',
        projectIds: ['bus-reservation'],
      },
      {
        name: 'Swagger / OpenAPI',
        brand: 'emerald',
        icon: 'file-code',
        summary:
          'Generates interactive REST API documentation for the Bus Reservation System.',
        projectIds: ['bus-reservation'],
      },
    ],
  },
  {
    title: 'Databases',
    accent: 'blue',
    items: [
      {
        name: 'PostgreSQL',
        brand: 'blue',
        icon: 'database',
        summary:
          'Primary relational database storing buses, routes, passengers, and booking records in the Bus Reservation System.',
        projectIds: ['bus-reservation'],
      },
      {
        name: 'Google Cloud Firestore',
        brand: 'amber',
        icon: 'flame',
        summary:
          'Integrated alongside Firebase Authentication and Admin SDK in the Bus Reservation System.',
        projectIds: ['bus-reservation'],
      },
    ],
  },
  {
    title: 'Core Concepts & Patterns',
    accent: 'purple',
    items: [
      {
        name: 'Object-Oriented Programming (OOP)',
        brand: 'purple',
        icon: 'box',
        summary:
          'Applied across Java internship modules (Task Management, Banking System, Quiz, Temperature Converter) and Spring Boot services.',
        projectIds: ['task-management', 'banking-system', 'utilities', 'bus-reservation'],
      },
      {
        name: 'Data Structures & Algorithms (DSA)',
        brand: 'purple',
        icon: 'cpu',
        summary:
          'Practiced and applied in Java utility applications like the Calculator and Number Guessing Game during the Saiket Systems internship.',
        projectIds: ['utilities'],
      },
      {
        name: 'Layered Architecture',
        brand: 'indigo',
        icon: 'layers',
        summary:
          'Structures controller, service, and repository responsibilities cleanly in the Bus Reservation System.',
        projectIds: ['bus-reservation'],
      },
      {
        name: 'DTO Pattern',
        brand: 'indigo',
        icon: 'braces',
        summary:
          'Decouples API request/response contracts from persistence entities across backend services.',
        projectIds: ['bus-reservation'],
      },
      {
        name: 'Builder Pattern',
        brand: 'purple',
        icon: 'wrench',
        summary:
          'Used for clean object construction alongside Lombok and DTOs in Java backend code.',
        projectIds: ['bus-reservation'],
      },
      {
        name: 'Repository Pattern',
        brand: 'indigo',
        icon: 'hard-drive',
        summary:
          'Abstracts PostgreSQL persistence and query operations via Spring Data JPA.',
        projectIds: ['bus-reservation'],
      },
      {
        name: 'Mapper Pattern',
        brand: 'purple',
        icon: 'arrow-left-right',
        summary:
          'Translates cleanly between entity models and DTO payloads across backend layers.',
        projectIds: ['bus-reservation'],
      },
    ],
  },
  {
    title: 'Tools & Platforms',
    accent: 'amber',
    items: [
      {
        name: 'Git',
        brand: 'orange',
        icon: 'git-branch',
        summary:
          'Version control workflow used to track code changes across Java and Spring Boot development.',
        projectIds: [],
      },
      {
        name: 'GitHub',
        brand: 'slate',
        icon: 'git-fork',
        summary:
          'Hosts source repositories and project code under github.com/Hari-197725.',
        projectIds: [],
      },
      {
        name: 'Maven',
        brand: 'orange-red',
        icon: 'package',
        summary:
          'Build and dependency management tool used in the Spring Boot Bus Reservation System.',
        projectIds: ['bus-reservation'],
      },
      {
        name: 'Eclipse',
        brand: 'indigo',
        icon: 'code-2',
        summary:
          'Java IDE used for writing, running, and debugging core Java applications.',
        projectIds: [],
      },
      {
        name: 'IntelliJ IDEA',
        brand: 'purple',
        icon: 'terminal',
        summary:
          'Primary IDE for Java 17 and Spring Boot backend API development.',
        projectIds: [],
      },
      {
        name: 'Postman',
        brand: 'orange',
        icon: 'send',
        summary:
          'Used to test RESTful API endpoints, authentication tokens, validation, and responses.',
        projectIds: ['bus-reservation'],
      },
    ],
  },
];

export const TIMELINE_ITEMS = [
  {
    type: 'Experience',
    title: 'Java Intern',
    organization: 'Cognifyz',
    period: 'May 2026 – Jun 2026',
    bullets: [
      'Engineered a Task Management System featuring full CRUD operations and File I/O integration, ensuring 100% data persistence across application sessions.',
      'Developed a comprehensive Banking System module handling account management, secure deposits, withdrawals, and real-time balance inquiries with robust exception handling.',
      'Built foundational Java applications (Quiz, Temperature Converter, Number Patterns) focusing on core OOP principles and clean code practices.',
    ],
  },
  {
    type: 'Experience',
    title: 'Java Intern',
    organization: 'Saiket Systems',
    period: 'May 2026 – Jun 2026',
    bullets: [
      'Designed and implemented a To-Do List application utilizing File I/O for persistent data storage, optimizing read/write operations for local data management.',
      'Developed utility applications (Calculator, Number Guessing Game) to strengthen problem-solving skills and apply Data Structures & Algorithms (DSA) concepts in Java.',
    ],
  },
  {
    type: 'Education',
    title: 'B.Com (Computer Applications)',
    organization: 'Nadar Mahajana Sangam S. Vellaichamy Nadar College',
    period: '2019 – 2022',
    grade: 'CGPA: 7.7 / 10',
    bullets: [],
  },
  {
    type: 'Education',
    title: '12th Standard',
    organization: 'Muthuthevar Mukkulathore Higher Secondary School',
    period: '2018 – 2019',
    grade: 'Percentage: 53.8%',
    bullets: [],
  },
];
