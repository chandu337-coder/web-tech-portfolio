export interface Project {
  slug: string;
  title: string;
  tagline: string;
  classification: 'Web Technology Capstone' | 'Independent Full-Stack Project' | 'Academic / Systems Project';
  overview: string;
  problemStatement: string;
  objectives: string[];
  technologies: string[];
  features: string[];
  architecture: string;
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  setupInstructions?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'pillpoint',
    title: 'PILLPOINT',
    tagline: 'Full-Stack Medical Store & Healthcare E-Commerce Platform ("Your Health, Just a Click Away.")',
    classification: 'Web Technology Capstone',
    overview:
      'PILLPOINT is a full-stack online pharmacy and healthcare e-commerce web application built with React + Vite + Tailwind CSS on the frontend and Node.js + Express + SQLite on the backend.',
    problemStatement:
      'Patients and customers need a structured digital pharmacy workflow to browse healthcare products, upload prescriptions for pharmacist verification before purchasing Rx items, book lab tests, and track orders.',
    objectives: [
      'Provide a responsive e-commerce storefront for healthcare products, lab tests, and health articles.',
      'Enforce prescription-required (Rx) verification prior to checkout.',
      'Implement JWT-based authentication, cart/wishlist persistence, order tracking, and an admin dashboard.',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite (node:sqlite)', 'JWT', 'Multer'],
    features: [
      '19 frontend pages including Home, Products, ProductDetails, Cart, Wishlist, Checkout, OrderTracking, Prescriptions, LabTests, Articles, StoreLocator, and AdminDashboard.',
      '16 relational SQLite tables initialized and seeded automatically (36 demo products, 14 categories, 8 lab tests, 9 articles, 8 stores).',
      'JWT authentication & admin role guard, plus Multer file upload validation (PNG/JPG/WEBP/PDF, max 5 MB) for prescriptions.',
      '14 Python test scripts (test1.py – test14.py) included in the project root.',
    ],
    architecture:
      'Monorepo in final_pp/pillpoint-fullstack/ with a React + Vite client (client/) proxying /api requests to an Express + SQLite server (server/) using Node built-in node:sqlite.',
    setupInstructions:
      'cd "Web Technologies Practice Programs-20261224T125147Z-1-001/Web Technologies Practice Programs/final_pp/pillpoint-fullstack"\nnpm run install:all\nnpm run dev',
  },
  {
    slug: 'civicfix',
    title: 'CivicFix',
    tagline: 'Public Issue Reporting System connecting citizens and local authorities.',
    classification: 'Independent Full-Stack Project',
    overview:
      'CivicFix is a civic issue reporting platform hosted on Vercel with a separate Node.js + Express backend on Render, enabling citizens to report and track public infrastructure issues.',
    problemStatement:
      'Communities need an accessible, transparent way to report local infrastructure issues such as potholes, damaged streetlights, garbage accumulation, and water leakage, and track their resolution.',
    objectives: [
      'Enable citizens to register, log in, and submit geo-located issue reports with optional photo uploads.',
      'Support live multi-language UI translation (English, ಕನ್ನಡ, हिन्दी).',
      'Provide role-based dashboards for citizens to track reports and admins to manage and update complaint statuses.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express', 'Vercel', 'Render'],
    features: [
      'Live language switcher supporting English, Kannada (ಕನ್ನಡ), and Hindi (हिन्दी).',
      '4 core issue categories: Potholes, Damaged Streetlights, Garbage Accumulation, and Water Leakage.',
      'Citizen flow: Register, Login, Submit Report (title, category, description min 20 chars, location, optional JPG/PNG photo max 5 MB), and Track Status (Pending → In Progress → Resolved).',
      'Role-based navigation & access control separating citizen (dashboard.html, report.html, my-reports.html) and admin (admin.html) views.',
    ],
    architecture:
      'Static 7-page HTML/CSS/JS frontend (index.html, login.html, register.html, dashboard.html, report.html, my-reports.html, admin.html) hosted on Vercel, communicating via Bearer JWT with a Node.js + Express API hosted on Render.',
    liveUrl: 'https://civicfix-ashy.vercel.app/',
    liveLabel: 'Visit CivicFix',
  },
  {
    slug: 'mlfq-simulator',
    title: 'MLFQ CPU Scheduling Simulator',
    tagline: 'Interactive OS Scheduling Lab for Multi-Level Feedback Queue simulation.',
    classification: 'Academic / Systems Project',
    overview:
      'A web-based Operating Systems scheduling laboratory featuring an introduction, MLFQ theory, and an interactive CPU scheduling simulator.',
    problemStatement:
      'Understanding Multi-Level Feedback Queue (MLFQ) scheduling algorithms requires visualizing how processes move between priority queues and time quanta.',
    objectives: [
      'Explain MLFQ scheduling theory alongside an interactive browser-based simulation.',
      'Provide a clean multi-page static web interface for OS lab demonstrations.',
    ],
    technologies: ['HTML5', 'CSS3'],
    features: [
      'Three-page structure: index.html (OS Scheduling Lab – Introduction), about-mlfq.html (MLFQ Theory), and simulator.html (Simulation).',
      'Shared stylesheet (styles.css) for consistent lab presentation.',
    ],
    architecture:
      'Static multi-page HTML/CSS application hosted on GitHub (Chandu337coder/mlfq-simulation).',
    githubUrl: 'https://github.com/Chandu337coder/mlfq-simulation',
  },
  {
    slug: 'hospital-management',
    title: 'Hospital Management System (DBMS-connectivity)',
    tagline: 'Simple Hospital Management System with SQLite database connectivity.',
    classification: 'Academic / Systems Project',
    overview:
      'A Node.js and SQLite-backed Hospital Management System demonstrating database connectivity and CRUD operations.',
    problemStatement:
      'Demonstrate practical backend database connectivity using JavaScript, Express/Node.js, and a relational SQLite database.',
    objectives: [
      'Connect a Node.js server (server.js) to a local SQLite database (hospital.db via db.js).',
      'Serve a frontend interface from the public/ directory.',
    ],
    technologies: ['JavaScript', 'Node.js', 'SQLite'],
    features: [
      'Modular database layer (db.js) connected to hospital.db.',
      'Server entry point (server.js) with static frontend assets in public/.',
    ],
    architecture:
      'Node.js backend (server.js, db.js, hospital.db, package.json) paired with static frontend files in public/.',
    githubUrl: 'https://github.com/Chandu337coder/DBMS-connectivity',
  },
];
