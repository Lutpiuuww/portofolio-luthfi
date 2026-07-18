// ============================================
// STATIC DATA — Muhammad Luthfi Fadil Portfolio
// ============================================

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  category: string;
  github?: string;
  liveUrl?: string;
  featured: boolean;
  year: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  date: string;
  readTime: string;
  tags: string[];
  category: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  priceRange: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  type: 'work' | 'education';
}

export const personalInfo = {
  name: "Muhammad Luthfi Fadil",
  shortName: "Luthfi Fadil",
  initials: "LF",
  role: "Full Stack Developer",
  tagline: "Crafting Digital Experiences That Matter",
  bio: "I'm a passionate Full Stack Developer with a keen eye for design and a love for building elegant, performant web applications. I specialize in modern JavaScript frameworks and creating seamless user experiences that bridge the gap between beautiful design and powerful functionality.",
  longBio: "With a deep understanding of both frontend and backend technologies, I bring ideas to life through clean code and thoughtful architecture. From responsive web applications to scalable backend systems, I approach every project with creativity and precision. My goal is to create digital products that not only look stunning but also deliver exceptional performance and user satisfaction.",
  email: "muhammadluthfiaja41@gmail.com",
  phone: "082160666259",
  github: "https://github.com/Lutpiuuww",
  githubUsername: "Lutpiuuww",
  location: "Indonesia",
  available: true,
};

export const stats = [
  { label: "Projects Completed", value: 25, suffix: "+" },
  { label: "Years Experience", value: 3, suffix: "+" },
  { label: "Happy Clients", value: 15, suffix: "+" },
  { label: "Tech Stacks", value: 12, suffix: "" },
];

export const skills: Skill[] = [
  // Frontend
  { name: "HTML5", level: 95, category: "Frontend" },
  { name: "CSS3 / Tailwind", level: 90, category: "Frontend" },
  { name: "JavaScript", level: 92, category: "Frontend" },
  { name: "TypeScript", level: 85, category: "Frontend" },
  { name: "React.js", level: 90, category: "Frontend" },
  { name: "Next.js", level: 88, category: "Frontend" },
  { name: "Vue.js", level: 75, category: "Frontend" },
  // Backend
  { name: "Node.js", level: 85, category: "Backend" },
  { name: "Express.js", level: 82, category: "Backend" },
  { name: "Python", level: 78, category: "Backend" },
  { name: "PHP / Laravel", level: 80, category: "Backend" },
  { name: "REST API", level: 88, category: "Backend" },
  // Database & Tools
  { name: "MySQL", level: 82, category: "Database" },
  { name: "MongoDB", level: 78, category: "Database" },
  { name: "PostgreSQL", level: 75, category: "Database" },
  { name: "Git / GitHub", level: 90, category: "Tools" },
  { name: "Docker", level: 70, category: "Tools" },
  { name: "Figma", level: 80, category: "Tools" },
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    role: "Full Stack Developer",
    company: "Freelance",
    period: "2023 — Present",
    description: "Building custom web applications and digital solutions for clients across various industries. Specializing in React, Next.js, and Node.js ecosystems with a focus on performance and user experience.",
    type: "work",
  },
  {
    id: "exp-2",
    role: "Frontend Developer",
    company: "Tech Startup",
    period: "2022 — 2023",
    description: "Developed responsive and interactive user interfaces using React.js and TypeScript. Collaborated with design teams to implement pixel-perfect UI components and optimize web performance.",
    type: "work",
  },
  {
    id: "exp-3",
    role: "Junior Web Developer",
    company: "Web Agency",
    period: "2021 — 2022",
    description: "Started my professional journey building websites and web applications using HTML, CSS, JavaScript, and PHP. Gained experience in WordPress development and responsive design principles.",
    type: "work",
  },
  {
    id: "exp-4",
    role: "Computer Science",
    company: "University",
    period: "2020 — Present",
    description: "Pursuing a degree in Computer Science with a focus on software engineering, data structures, algorithms, and web technologies.",
    type: "education",
  },
];

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce platform with real-time inventory management, payment gateway integration, and admin dashboard.",
    longDescription: "Built a comprehensive e-commerce solution featuring product catalog management, shopping cart functionality, Stripe payment integration, order tracking, and a powerful admin dashboard with analytics. The platform handles thousands of products with optimized search and filtering capabilities.",
    image: "/images/project-ecommerce.jpg",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe"],
    category: "Full Stack",
    github: "https://github.com/Lutpiuuww",
    liveUrl: "#",
    featured: true,
    year: "2024",
  },
  {
    id: "proj-2",
    title: "AI Chat Dashboard",
    description: "An intelligent chat application powered by AI with real-time messaging, conversation history, and smart suggestions.",
    longDescription: "Developed an AI-powered chat dashboard that enables users to interact with multiple AI models. Features include conversation threading, markdown rendering, code syntax highlighting, file attachments, and export functionality. Built with a focus on responsive design and accessibility.",
    image: "/images/project-ai-chat.jpg",
    tags: ["React", "Node.js", "Socket.io", "OpenAI API", "MongoDB"],
    category: "Full Stack",
    github: "https://github.com/Lutpiuuww",
    liveUrl: "#",
    featured: true,
    year: "2024",
  },
  {
    id: "proj-3",
    title: "Portfolio CMS",
    description: "A headless CMS built specifically for developer portfolios with markdown support and customizable themes.",
    longDescription: "Created a headless content management system tailored for developers to manage their portfolio content. Features include markdown editing with live preview, image optimization, SEO management, theme customization, and API-first architecture for easy integration with any frontend framework.",
    image: "/images/project-cms.jpg",
    tags: ["Next.js", "Sanity", "Tailwind CSS", "Vercel"],
    category: "Frontend",
    github: "https://github.com/Lutpiuuww",
    liveUrl: "#",
    featured: true,
    year: "2024",
  },
  {
    id: "proj-4",
    title: "Task Management App",
    description: "A collaborative project management tool with kanban boards, team features, and real-time updates.",
    longDescription: "Designed and developed a project management application inspired by Trello and Notion. Key features include drag-and-drop kanban boards, real-time collaboration, task assignments, due date tracking, file attachments, and activity logs. Supports team workspaces with role-based access control.",
    image: "/images/project-taskapp.jpg",
    tags: ["React", "Firebase", "Tailwind CSS", "DnD Kit"],
    category: "Frontend",
    github: "https://github.com/Lutpiuuww",
    featured: false,
    year: "2023",
  },
  {
    id: "proj-5",
    title: "RESTful API Service",
    description: "A scalable REST API service with authentication, rate limiting, and comprehensive documentation.",
    longDescription: "Built a production-ready REST API service with JWT authentication, role-based authorization, rate limiting, request validation, and comprehensive Swagger documentation. The API follows best practices for security, error handling, and pagination.",
    image: "/images/project-api.jpg",
    tags: ["Node.js", "Express", "JWT", "Swagger", "MySQL"],
    category: "Backend",
    github: "https://github.com/Lutpiuuww",
    featured: false,
    year: "2023",
  },
  {
    id: "proj-6",
    title: "Weather Dashboard",
    description: "A beautiful weather dashboard with real-time data, interactive maps, and 7-day forecasts.",
    longDescription: "Created an elegant weather dashboard that displays real-time weather data with interactive maps, hourly and 7-day forecasts, air quality index, and weather alerts. Features include location search, favorite cities, unit conversion, and beautiful weather animations.",
    image: "/images/project-weather.jpg",
    tags: ["Vue.js", "OpenWeather API", "Chart.js", "CSS3"],
    category: "Frontend",
    github: "https://github.com/Lutpiuuww",
    featured: false,
    year: "2023",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    slug: "building-modern-web-apps-with-nextjs",
    title: "Building Modern Web Apps with Next.js 15",
    excerpt: "Explore the latest features of Next.js 15 and learn how to build blazing-fast web applications with the App Router, Server Components, and more.",
    content: `Next.js 15 brings exciting new features that make building modern web applications easier and more performant than ever. In this article, we'll explore the key improvements and how to leverage them in your projects.

## Server Components by Default

One of the most significant changes is that all components are now Server Components by default. This means better performance out of the box, as components are rendered on the server and sent as HTML to the client.

## The App Router

The App Router provides a more intuitive way to handle routing in your Next.js applications. With file-based routing, nested layouts, and loading states, building complex applications becomes much simpler.

## Performance Improvements

Next.js 15 includes significant performance improvements including faster builds, optimized bundling, and better code splitting. These improvements result in faster page loads and better Core Web Vitals scores.

## Getting Started

To start a new Next.js 15 project, simply run:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

This will set up a new project with all the latest features and best practices built in.`,
    coverImage: "/images/blog-nextjs.jpg",
    date: "2024-12-15",
    readTime: "8 min read",
    tags: ["Next.js", "React", "Web Development"],
    category: "Development",
  },
  {
    id: "blog-2",
    slug: "mastering-tailwind-css-design-system",
    title: "Mastering Tailwind CSS: Building a Design System",
    excerpt: "Learn how to create a comprehensive design system using Tailwind CSS that ensures consistency across your entire application.",
    content: `Tailwind CSS has revolutionized how we approach styling in web development. In this guide, we'll walk through creating a robust design system that you can use across all your projects.

## Why a Design System?

A design system ensures visual consistency, speeds up development, and makes your codebase more maintainable. With Tailwind CSS, building one is more straightforward than ever.

## Custom Color Palette

Start by defining your custom colors in your Tailwind configuration. Choose colors that reflect your brand and create a harmonious palette.

## Typography Scale

Define a consistent typography scale with appropriate font sizes, line heights, and font weights for headings, body text, and UI elements.

## Component Patterns

Create reusable component patterns like cards, buttons, inputs, and navigation elements that use your design tokens consistently.

## Dark Mode Support

Implement dark mode using Tailwind's built-in dark mode support, ensuring your design system works beautifully in both light and dark themes.`,
    coverImage: "/images/blog-tailwind.jpg",
    date: "2024-11-28",
    readTime: "6 min read",
    tags: ["Tailwind CSS", "Design System", "CSS"],
    category: "Design",
  },
  {
    id: "blog-3",
    slug: "typescript-best-practices-2024",
    title: "TypeScript Best Practices in 2024",
    excerpt: "Essential TypeScript patterns and best practices that every developer should know for writing clean, type-safe code.",
    content: `TypeScript continues to grow in popularity, and with good reason. Let's explore the best practices that will help you write better TypeScript code in 2024.

## Strict Mode Always

Always enable strict mode in your tsconfig.json. This catches more potential errors at compile time and forces you to write more robust code.

## Use Type Inference

Don't over-annotate your code. TypeScript's type inference is powerful — let it do the work when the type is obvious from context.

## Prefer Interfaces for Objects

Use interfaces for object shapes and types for unions, intersections, and mapped types. This gives you better error messages and is more extensible.

## Discriminated Unions

Use discriminated unions for handling different states in your application. This pattern is incredibly powerful for type-safe state management.

## Generic Constraints

Use generic constraints to create flexible yet type-safe functions and components that work with a variety of types while maintaining type safety.`,
    coverImage: "/images/blog-typescript.jpg",
    date: "2024-10-20",
    readTime: "10 min read",
    tags: ["TypeScript", "JavaScript", "Best Practices"],
    category: "Development",
  },
  {
    id: "blog-4",
    slug: "glassmorphism-ui-design-guide",
    title: "The Complete Guide to Glassmorphism UI Design",
    excerpt: "Master the art of glassmorphism in web design with practical CSS techniques and design principles for creating stunning glass effects.",
    content: `Glassmorphism has become one of the most popular design trends in modern UI. Let's dive deep into creating beautiful glass effects with CSS.

## What is Glassmorphism?

Glassmorphism is a design style that creates a frosted glass effect, giving UI elements a semi-transparent, blurred background that allows underlying content to show through subtly.

## Key CSS Properties

The three main CSS properties for glassmorphism are backdrop-filter, background with transparency, and border with subtle opacity.

## Creating the Perfect Glass Card

Combine these properties with proper shadows and borders to create cards that look like actual frosted glass panels.

## Best Practices

- Don't overuse transparency — some elements need solid backgrounds for readability
- Ensure sufficient contrast for accessibility
- Use subtle borders to define glass edges
- Add inner shadows for depth`,
    coverImage: "/images/blog-glassmorphism.jpg",
    date: "2024-09-05",
    readTime: "7 min read",
    tags: ["UI Design", "CSS", "Glassmorphism"],
    category: "Design",
  },
];

export const services: Service[] = [
  {
    id: "svc-1",
    title: "Web Development",
    description: "Custom web applications built with modern technologies. From landing pages to complex web apps, I deliver scalable, performant solutions tailored to your needs.",
    icon: "Globe",
    features: [
      "Responsive design for all devices",
      "Modern frameworks (React, Next.js, Vue)",
      "Performance optimization",
      "SEO-friendly architecture",
      "Cross-browser compatibility",
    ],
    priceRange: "Starting from $500",
  },
  {
    id: "svc-2",
    title: "UI/UX Design",
    description: "Beautiful, intuitive interfaces that delight users. I create designs that not only look stunning but also provide seamless user experiences.",
    icon: "Palette",
    features: [
      "User research & wireframing",
      "Interactive prototypes",
      "Design system creation",
      "Responsive design",
      "Usability testing",
    ],
    priceRange: "Starting from $300",
  },
  {
    id: "svc-3",
    title: "Backend Development",
    description: "Robust server-side solutions that power your applications. From RESTful APIs to database design, I build the backbone of your digital products.",
    icon: "Server",
    features: [
      "RESTful API development",
      "Database design & optimization",
      "Authentication & authorization",
      "Cloud deployment (AWS, Vercel)",
      "Third-party API integration",
    ],
    priceRange: "Starting from $600",
  },
  {
    id: "svc-4",
    title: "Mobile App Development",
    description: "Cross-platform mobile applications using React Native. One codebase for both iOS and Android with native-like performance.",
    icon: "Smartphone",
    features: [
      "Cross-platform (iOS & Android)",
      "React Native development",
      "Native performance",
      "Push notifications",
      "App Store deployment",
    ],
    priceRange: "Starting from $800",
  },
];

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "Services", href: "/services" },
];

export const processSteps = [
  {
    step: 1,
    title: "Discovery",
    description: "We discuss your vision, goals, and requirements to create a clear project roadmap.",
  },
  {
    step: 2,
    title: "Design",
    description: "I create wireframes and visual designs that align with your brand and user needs.",
  },
  {
    step: 3,
    title: "Development",
    description: "Building your project with clean code, modern technologies, and best practices.",
  },
  {
    step: 4,
    title: "Launch & Support",
    description: "Deploying your project and providing ongoing support to ensure everything runs smoothly.",
  },
];
