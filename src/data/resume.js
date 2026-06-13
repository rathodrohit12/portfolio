export const profile = {
  name: 'Rohit Rathod',
  title: 'Java Fullstack Developer',
  tagline:
    'Building production-grade microservices, enterprise web apps & AI-powered systems.',
  location: 'Ch. Sambhajinagar, Maharashtra, India',
  phone: '+91 9607632191',
  email: 'rohit8064r@gmail.com',
  linkedin: 'https://linkedin.com/in/rohitrathod12/',
  github: 'https://github.com/rathodrohit12',
  summary:
    'Java Fullstack Developer with 2+ years of professional experience, building production-grade microservices and enterprise web applications. Skilled in Spring Boot, React, REST APIs, Microservices Architecture and integrating AI/ML solutions (OpenCV, LangChain, OpenAI API) into real-world systems. Strong foundation in SOLID principles, system design, and end-to-end software delivery in Agile environments.',
}

export const stats = [
  { label: 'Years Experience', value: '2+' },
  { label: 'REST APIs Built', value: '30+' },
  { label: 'Projects Shipped', value: '10+' },
  { label: 'Tech Stack', value: '20+' },
]

export const experience = [
  {
    company: 'Forbes & Company Limited',
    role: 'Graduate Engineer Trainee — Java Developer',
    period: 'June 2025 — Present',
    location: 'Ch. Sambhajinagar, Maharashtra',
    points: [
      'Designed and shipped an Internal Timesheet Application (Spring Boot + React) adopted company-wide, automating productivity tracking and reducing manual reporting effort.',
      'Built a Laser Recommendation Engine (React + Spring Boot) delivering data-driven hardware suggestions, cutting manual hardware selection time significantly.',
      'Optimized and upgraded legacy Java-based enterprise marking web applications, improving performance and extending feature sets for B2B customers.',
      'Engineered utility software for automated VIN generation and manufacturing traceability, deployed directly on the production line.',
    ],
  },
  {
    company: 'Androjavatech4u',
    role: 'Java Developer Intern',
    period: 'July 2024 — May 2025',
    location: 'Remote',
    points: [
      'Delivered 4+ production-style Spring projects using Spring Boot, JPA/Hibernate and MySQL.',
      'Designed and optimized RESTful APIs achieving a 30% reduction in response time through query optimization and caching strategies.',
      'Secured applications with Spring Security across multiple projects; executed 50+ debugging and integration test cycles.',
    ],
  },
]

export const projects = [
  {
    name: 'E-Shopping Platform',
    tech: ['Spring Boot', 'Feign', 'JWT', 'Kafka', 'MongoDB', 'PostgreSQL', 'Docker'],
    github:
      'https://github.com/rathodrohit12/ecommerce-platform-microservices',
    points: [
      'Architected a cloud-native microservices e-commerce backend with 30+ REST APIs across customer, order, inventory, and payment services.',
      'Secured the platform using OAuth2 + JWT, Spring Security, and API Gateway with route-level authorization policies.',
      'Configured Eureka service discovery and Feign Clients; integrated Kafka for asynchronous event streaming between services.',
      'Containerized all services with Docker Compose; centralized config via Spring Cloud Config Server.',
    ],
  },
  {
    name: 'Employee Management System',
    tech: ['Spring Boot', 'Spring Security', 'JPA', 'Thymeleaf', 'Bootstrap', 'MySQL'],
    github:
      'https://github.com/rathodrohit12/user-management-system-with-spring-security',
    points: [
      'Built a fullstack HR application managing 500+ employee profiles with CRUD, pagination, search and role-based dashboards.',
      'Implemented Spring Security RBAC (Admin / Manager / User) with custom login, session management and access control.',
      'Designed a responsive UI using Thymeleaf + Bootstrap 5 with server-side form validation and role-conditional rendering.',
    ],
  },
]

export const skills = [
  {
    category: 'Languages',
    items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'C/C++', 'C#', 'HTML/CSS'],
  },
  {
    category: 'Backend',
    items: ['Spring Boot', 'Spring Security', 'Hibernate/JPA', 'Microservices', 'REST API', 'Kafka', 'Redis'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'Thymeleaf', 'Bootstrap 5', 'Tailwind CSS'],
  },
  {
    category: 'Databases',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle'],
  },
  {
    category: 'DevOps & Tools',
    items: ['Docker', 'Git', 'GitHub', 'Maven', 'Jenkins', 'IntelliJ IDEA', 'Postman', 'VS Code'],
  },
]

export const education = [
  {
    school: 'Government College of Engineering, Aurangabad',
    degree: 'B.Tech — Information Technology',
    period: 'Nov 2021 — May 2025',
    detail: 'CGPA: 8.01 / 10',
    location: 'Ch. Sambhajinagar',
  },
  {
    school: 'Late Narayanrao Pawar Jr College, Hatnoor',
    degree: 'Higher Secondary Certificate (12th) — Science',
    period: 'June 2019 — May 2020',
    detail: 'Score: 80.15%',
    location: 'Ch. Sambhajinagar',
  },
]

export const certifications = [
  'NASSCOM Software Development Program — Java specialization, Gold distinction (72%), NASSCOM Future Skills Prime.',
  'NPTEL Java Programming — Certified with 81% score, IIT Kharagpur (Elite category).',
  'Active practitioner of AI-assisted development: GitHub Copilot, ChatGPT prompt engineering, and LLM API integration.',
]
