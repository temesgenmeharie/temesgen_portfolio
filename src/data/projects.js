import amazonCloneImg from "../assets/amazon-clone.png";
import todolistImg from "../assets/todolist.png";
import chatappImg from "../assets/chatapp.png";

// PIMS gallery screenshots
import pimsImg1 from "../assets/pims/pims-1.png";
import pimsImg2 from "../assets/pims/pims-2.png";
import pimsImg3 from "../assets/pims/pims-3.png";
import pimsImg4 from "../assets/pims/pims-4.png";
import pimsImg5 from "../assets/pims/pims-5.png";
import pimsImg6 from "../assets/pims/pims-6.png";

// Expense Tracker gallery screenshots
import etImg1 from "../assets/expense-tracker/et-1.png";
import etImg2 from "../assets/expense-tracker/et-2.png";
import etImg3 from "../assets/expense-tracker/et-3.png";
import etImg4 from "../assets/expense-tracker/et-4.png";
import etImg5 from "../assets/expense-tracker/et-5.png";
import etImg6 from "../assets/expense-tracker/et-6.png";
import etImg7 from "../assets/expense-tracker/et-7.png";

// E-Book Marketplace gallery screenshots
import ebookImg1 from "../assets/ebook-marketplace/ebook-1.jpg";
import ebookImg2 from "../assets/ebook-marketplace/ebook-2.jpg";
import ebookImg3 from "../assets/ebook-marketplace/ebook-3.jpg";
import ebookImg4 from "../assets/ebook-marketplace/ebook-4.jpg";

export const projects = [
  {
    id: 1,
    title: "Pharmacy Inventory Management System",
    description:
      "A full-stack pharmacy management platform built with NestJS and React. Features real-time stock tracking, medicine expiration alerts, prescription sales reporting, supplier management, JWT-secured authentication, AWS S3 file storage, automated reordering, and Swagger API documentation.",
    image: pimsImg1,
    tags: [
      "NestJS", "PostgreSQL", "Prisma ORM",
      "React 19", "TypeScript", "Tailwind CSS 4",
    ],
    techStack: {
      backend: [
        { name: "NestJS 10.x", note: "TypeScript Node.js framework" },
        { name: "PostgreSQL 16", note: "via Prisma ORM" },
        { name: "JWT + Passport.js", note: "Authentication" },
        { name: "AWS S3 / MinIO", note: "File storage" },
      ],
      frontend: [
        { name: "React 19 + TypeScript", note: "UI framework" },
        { name: "Tailwind CSS 4.x", note: "Styling" },
        { name: "Zustand + React Query", note: "State management" },
        { name: "Recharts", note: "Charts & analytics" },
      ],
    },
    githubUrl: "https://github.com/temesgenmeharie/PIMS",
    liveUrl: null,
    hasVideo: false,
    gallery: [pimsImg1, pimsImg2, pimsImg3, pimsImg4, pimsImg5, pimsImg6],
    category: "Full Stack",
    isShowcase: true,
    featured: true,
  },
  {
    id: 2,
    title: "Ethiopian E-Book Marketplace Platform",
    description:
      "A full-stack multi-vendor digital bookstore engineered for Ethiopian and international authors, publishers, and readers. Supports multi-currency pricing (ETB & USD), an editorial moderation pipeline, dual-format digital distribution (PDF & EPUB) via protected S3 byte-range streaming, double-entry financial ledgers with automated commission splits, and hierarchical role-based access control.",
    image: ebookImg1,
    tags: [
      "Next.js 14", "React 18", "TypeScript", "Tailwind CSS",
      "PostgreSQL", "Prisma ORM", "MinIO (S3)", "Redis", "Docker Compose", "Vitest",
    ],
    techStack: {
      backend: [
        { name: "Next.js Route Handlers", note: "Modular domain services (RBAC, Catalog, Moderation, Orders, Payments, Finance, Library)" },
        { name: "PostgreSQL 16 + Prisma ORM", note: "Relational schema & double-entry ledgers" },
        { name: "MinIO (S3)", note: "Protected PDF & EPUB streaming via @aws-sdk/client-s3" },
        { name: "Redis 7", note: "Caching & session support" },
        { name: "Zod + Decimal.js + bcryptjs", note: "Validation, exact monetary math & auth" },
        { name: "Docker Compose + Adminer", note: "Containerized stack & DB management" },
      ],
      frontend: [
        { name: "Next.js 14 (App Router)", note: "SSR & client routing" },
        { name: "React 18 + TypeScript", note: "Type-safe UI components" },
        { name: "Tailwind CSS", note: "Responsive styling" },
        { name: "Lucide Icons", note: "UI iconography" },
        { name: "Vitest + React Testing Library", note: "Unit & component testing" },
      ],
    },
    githubUrl: "https://github.com/temesgenmeharie/E-Book",
    liveUrl: null,
    hasVideo: false,
    gallery: [ebookImg1, ebookImg2, ebookImg3, ebookImg4],
    category: "Full Stack",
    isShowcase: true,
    featured: true,
  },
  {
    id: 3,
    title: "Personal Finance Expense Tracker",
    description:
      "A production-grade full-stack personal finance application. Helps users track expenses, manage income streams, set dynamic budgets, and visualize financial health through interactive reports — featuring secure JWT authentication, advanced filtering, custom categorization, and real-time data export.",
    image: etImg1,
    tags: [
      "FastAPI", "PostgreSQL", "SQLAlchemy",
      "React 18", "TailwindCSS", "Recharts", "Docker",
    ],
    techStack: {
      backend: [
        { name: "Python 3.12 + FastAPI 0.115", note: "Async REST framework" },
        { name: "PostgreSQL 16", note: "via SQLAlchemy 2.x async ORM" },
        { name: "JWT + bcrypt", note: "Authentication & password hashing" },
        { name: "Alembic", note: "Database migrations" },
        { name: "Pytest", note: "Testing" },
      ],
      frontend: [
        { name: "React 18 + Vite", note: "UI framework & build tool" },
        { name: "TailwindCSS 3.4", note: "Dark-themed styling" },
        { name: "Recharts", note: "Interactive charts & visualizations" },
        { name: "React Hook Form", note: "Form handling" },
        { name: "React Router v6", note: "Navigation" },
        { name: "Axios", note: "HTTP client" },
      ],
    },
    githubUrl: "https://github.com/temesgenmeharie/Expense-Tracker",
    liveUrl: null,
    hasVideo: false,
    gallery: [etImg1, etImg2, etImg3, etImg4, etImg5, etImg6, etImg7],
    category: "Full Stack",
    isShowcase: true,
    featured: true,
  },
  {
    id: 4,
    title: "E-Commerce Shopping Platform",
    description:
      "A full-stack e-commerce platform inspired by Amazon. Features category browsing (Electronics, Clothing, Home & Kitchen, Books, etc.), product search, interactive shopping cart, user sign-in, and responsive product showcases.",
    image: amazonCloneImg,
    tags: ["React", "Node.js", "Tailwind CSS"],
    githubUrl: "https://github.com/temesgenmeharie/amazon-frontend-clone.git",
    liveUrl: null,
    hasVideo: false,
    gallery: [amazonCloneImg],
  },
  {
    id: 5,
    title: "Task Management & Todo List Application",
    description:
      "A feature-rich task management web application. Supports scheduling tasks with date & time pickers, status filtering ('All Tasks', 'Active', 'Completed'), editing, deleting, and visual completion status.",
    image: todolistImg,
    tags: ["React", "JavaScript", "Tailwind CSS"],
    githubUrl: "https://github.com/temesgenmeharie/ToDoList.git",
    liveUrl: "https://todolist-three-olive-11.vercel.app",
    hasVideo: false,
    gallery: [todolistImg],
  },
  {
    id: 6,
    title: "Real-Time Chat Messaging Application",
    description:
      "A sleek real-time messaging application featuring instant group & private messaging, online status indicators, file/media sharing, and dark mode customization built with WebSockets.",
    image: chatappImg,
    tags: ["React", "Node.js", "Socket.io", "Tailwind CSS"],
    githubUrl: "https://github.com/temesgenmeharie",
    liveUrl: null,
    hasVideo: false,
    gallery: [chatappImg],
  },
];

export default projects;
