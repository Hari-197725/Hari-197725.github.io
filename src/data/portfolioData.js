export const PROFILE = {
  name: 'Hariharan M N',
  initials: 'HM',
  avatarUrl: './profile.jpg',
  role: 'Backend Software Developer',
  targetRole: 'Entry-level Java Developer',
  headlineStack: 'Java 17 · Spring Boot · PostgreSQL',
  heroIntro:
    'Building scalable RESTful APIs, secure Firebase authentication flows, and clean layered architectures with Java 17, Spring Boot, and PostgreSQL.',
  location: 'Madurai, Tamil Nadu - 625005',
  email: 'hariharansubbhia@gmail.com',
  phone: '+91 9894454432',
  phoneHref: 'tel:+919894454432',
  linkedin: 'https://linkedin.com/in/hariharanmn',
  linkedinDisplay: 'linkedin.com/in/hariharanmn',
  github: 'https://github.com/Hari-197725',
  githubDisplay: 'github.com/Hari-197725',
  resumeUrl: './resume.pdf',
  languages: ['English', 'Tamil'],
  aboutParagraphs: [
    'Dedicated Backend Software Developer with a strong foundation in Java 17, Spring Boot, and relational database management (PostgreSQL).',
    'Experienced in designing scalable RESTful APIs, implementing secure authentication (Firebase), and utilizing layered architecture patterns. Adept at translating business requirements into robust, well-documented backend solutions.',
    'Seeking an entry-level Java Developer role to leverage expertise in the Spring ecosystem and deliver high-quality, efficient software.',
  ],
};

export const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    items: ['Java 17', 'SQL'],
  },
  {
    title: 'Frameworks & Libraries',
    items: ['Spring Boot', 'Spring Data JPA', 'Hibernate ORM', 'Lombok'],
  },
  {
    title: 'API Development',
    items: [
      'RESTful APIs',
      'CRUD Operations',
      'Jakarta Bean Validation',
      'Swagger / OpenAPI',
    ],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'Google Cloud Firestore'],
  },
  {
    title: 'Core Concepts & Patterns',
    items: [
      'Object-Oriented Programming (OOP)',
      'Data Structures & Algorithms (DSA)',
      'Layered Architecture',
      'DTO Pattern',
      'Builder Pattern',
      'Repository Pattern',
      'Mapper Pattern',
    ],
  },
  {
    title: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'Maven', 'Eclipse', 'IntelliJ IDEA', 'Postman'],
  },
];

export const FEATURED_PROJECT = {
  title: 'Bus Reservation System',
  status: 'In Progress',
  summary:
    'Developing a scalable Bus Reservation REST API using Spring Boot to manage buses, routes, passengers, bookings, and cancellations.',
  highlights: [
    'Integrating Firebase Authentication and Admin SDK to verify user login tokens and secure API requests.',
    'Building a robust relational database schema using PostgreSQL, Spring Data JPA, and Hibernate for efficient data retrieval and management.',
    'Implementing core business logic for real-time seat availability checks, booking confirmations, and cancellations.',
    'Engineering global exception handling and input validation using custom exceptions to ensure API reliability.',
    'Structuring the application using Layered Architecture and generating interactive API documentation using Swagger/OpenAPI.',
  ],
  tech: [
    'Java 17',
    'Spring Boot',
    'Firebase Authentication',
    'Firebase Admin SDK',
    'Google Cloud Firestore',
    'PostgreSQL',
    'Spring Data JPA',
    'Hibernate',
    'REST API',
    'Maven',
    'Lombok',
    'Swagger / OpenAPI',
  ],
  // Placeholder: add specific repository URL when published
  repoUrl: null,
  profileUrl: 'https://github.com/Hari-197725',
};

export const PROJECTS = [
  {
    title: 'Task Management System',
    context: 'Cognifyz · Java Intern',
    description:
      'Engineered a Task Management System featuring full CRUD operations and File I/O integration, ensuring 100% data persistence across application sessions.',
    tech: ['Java', 'CRUD Operations', 'File I/O', 'OOP'],
    // Placeholder: add specific repository URL
    repoUrl: null,
  },
  {
    title: 'Banking System Module',
    context: 'Cognifyz · Java Intern',
    description:
      'Developed a comprehensive Banking System module handling account management, secure deposits, withdrawals, and real-time balance inquiries with robust exception handling.',
    tech: ['Java', 'Exception Handling', 'OOP', 'Clean Code'],
    // Placeholder: add specific repository URL
    repoUrl: null,
  },
  {
    title: 'To-Do List & Java Utility Apps',
    context: 'Saiket Systems & Cognifyz',
    description:
      'Implemented a To-Do List application using File I/O for local persistence alongside utility apps (Calculator, Number Guessing Game, Quiz, Temperature Converter, Number Patterns) applying OOP and DSA.',
    tech: ['Java', 'File I/O', 'DSA', 'OOP'],
    // Placeholder: add specific repository URL
    repoUrl: null,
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
