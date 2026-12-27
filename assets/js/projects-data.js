window.PROJECTS = [
  {
    id: "sales-dashboard",
    title: "Sales Performance Dashboard",
    category: "Dashboard",
    meta: "Power BI • SQL • Excel",
    imageClass: "visual-analytics",
    summary: "An interactive dashboard tracking revenue, product performance, and regional trends, helping stakeholders spot opportunities and make data-backed decisions.",
    overview: "This project delivers a business-ready sales dashboard that turns raw transactional data into a clear performance story. It was designed for quick decision-making, with KPI cards, trend views, and breakdowns by region, product, and time period.",
    problem: "Sales reporting was scattered across spreadsheets, making it slow to track performance, spot underperforming products, and understand regional trends.",
    solution: "I modeled the sales data, wrote SQL queries for clean reporting tables, and built an interactive Power BI dashboard with filters, drill-downs, and KPI monitoring.",
    features: [
      "KPI cards for revenue, growth, orders, and average order value",
      "Monthly and quarterly trend analysis with interactive filters",
      "Product and region breakdowns to identify top performers",
      "Clean data model with calculated DAX measures",
      "User-friendly layout designed for non-technical stakeholders"
    ],
    tech: ["Power BI", "SQL", "Excel", "DAX", "Data Modeling"],
    role: "Data Analyst / Dashboard Developer",
    outcome: "Made sales reporting faster and clearer, enabling stakeholders to identify trends and act on opportunities with confidence.",
    github: "https://github.com/",
    demo: ""
  },
  {
    id: "etl-pipeline",
    title: "Automated ETL Data Pipeline",
    category: "Data Engineering",
    meta: "Python • PostgreSQL • APIs",
    imageClass: "visual-pipeline",
    summary: "A Python-based ETL pipeline that extracts data from multiple sources, cleans and transforms it, then loads it into a database for reporting and analysis.",
    overview: "This project automates the flow of data from source to storage. It pulls data from APIs/files, applies validation and transformation rules, and loads the clean output into PostgreSQL for downstream analytics and dashboards.",
    problem: "Manual data collection and cleaning were time-consuming and error-prone, delaying reports and creating inconsistencies.",
    solution: "I built a modular Python ETL pipeline with extraction, transformation, and loading stages, plus logging and basic validation to keep runs reliable.",
    features: [
      "Automated extraction from APIs and structured files",
      "Data cleaning, normalization, and validation steps",
      "PostgreSQL loading with structured, query-ready tables",
      "Reusable modular pipeline scripts",
      "Logging for run status and troubleshooting"
    ],
    tech: ["Python", "PostgreSQL", "SQL", "REST APIs", "ETL", "Pandas"],
    role: "Data Engineer",
    outcome: "Reduced manual data prep effort and created a dependable data foundation for reporting and analysis.",
    github: "https://github.com/",
    demo: ""
  },
  {
    id: "task-manager",
    title: "Full-Stack Task Manager",
    category: "Full-Stack",
    meta: "React • Node.js • MongoDB",
    imageClass: "visual-fullstack",
    summary: "A responsive web app for managing tasks with authentication, CRUD operations, and a clean UI — built to demonstrate end-to-end product development.",
    overview: "A full-stack task management application that lets users create, update, organize, and track tasks. The project demonstrates frontend-backend integration, REST API design, and persistent data storage.",
    problem: "Users need a simple, reliable way to manage daily tasks across devices without cluttered workflows.",
    solution: "I built a responsive React frontend with a Node.js/Express API and MongoDB storage, supporting full CRUD operations and a clean task-focused interface.",
    features: [
      "Create, edit, complete, and delete tasks (CRUD)",
      "REST API for task operations",
      "Responsive UI that works on desktop and mobile",
      "Structured backend with clean route/controller logic",
      "Persistent storage using MongoDB"
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "REST API", "Bootstrap/CSS"],
    role: "Full-Stack Developer",
    outcome: "Delivered a complete end-to-end web app demonstrating practical product development and API integration skills.",
    github: "https://github.com/",
    demo: ""
  },
  {
    id: "reporting-bot",
    title: "Automated Reporting Bot",
    category: "Automation",
    meta: "Python • Selenium • Email API",
    imageClass: "visual-automation",
    summary: "A Python automation script that collects data, generates formatted reports, and delivers them by email on schedule — saving hours of manual work every week.",
    overview: "This automation tool removes repetitive reporting work. It gathers data, prepares a formatted report, and sends it automatically to the right recipients on a schedule.",
    problem: "Weekly reporting required manual data collection, formatting, and email distribution, which was repetitive and easy to delay.",
    solution: "I created a Python bot that handles the full reporting flow end-to-end, including data extraction, report generation, and automated email delivery.",
    features: [
      "Automated data collection from web/files",
      "Formatted report generation (PDF/Excel-ready workflow)",
      "Scheduled execution for recurring reports",
      "Email delivery with attachments",
      "Error handling and status messages for reliable runs"
    ],
    tech: ["Python", "Selenium", "Pandas", "Email API", "Scheduling", "Scripting"],
    role: "Python & Automation Specialist",
    outcome: "Saved significant manual effort each week and made reporting consistent, timely, and less error-prone.",
    github: "https://github.com/",
    demo: ""
  },
  {
    id: "customer-insights",
    title: "Customer Insights Analysis",
    category: "Data Analysis",
    meta: "Python • Pandas • Matplotlib",
    imageClass: "visual-explore",
    summary: "An exploratory data analysis project uncovering customer behavior patterns and segmentation insights to support smarter marketing and product decisions.",
    overview: "An analysis project focused on understanding customer behavior. I cleaned and explored the dataset, visualized key patterns, and identified segments that can inform marketing and product strategy.",
    problem: "Customer data was available but underused, with limited visibility into behavior patterns and high-value segments.",
    solution: "I performed EDA using Python to clean the data, analyze trends, and create visualizations that translate findings into actionable insights.",
    features: [
      "Data cleaning and preparation for analysis",
      "Exploratory analysis of customer behavior and trends",
      "Visualizations for patterns, distributions, and segments",
      "Actionable insights to support business decisions",
      "Reproducible notebook-based workflow"
    ],
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Jupyter", "EDA"],
    role: "Data Analyst",
    outcome: "Provided clear customer insights and segmentation direction to support smarter marketing and product choices.",
    github: "https://github.com/",
    demo: ""
  },
  {
    id: "portfolio-website",
    title: "Responsive Portfolio Website",
    category: "Web Dev",
    meta: "HTML • CSS • Bootstrap 5",
    imageClass: "visual-web",
    summary: "A modern, mobile-friendly personal portfolio built with clean HTML, CSS, and Bootstrap 5 — focused on performance, accessibility, and a polished user experience.",
    overview: "A personal portfolio website designed to present skills, projects, and experience in a clear and engaging way. Built with semantic HTML, custom CSS, and Bootstrap 5 for responsive layout.",
    problem: "Needed a professional online presence that showcases multi-domain skills (software, data, automation) in a way that is easy to navigate.",
    solution: "I designed and built a responsive single-page portfolio with smooth animations, structured sections, project showcases, and a contact flow.",
    features: [
      "Responsive layout built with Bootstrap 5",
      "Custom visual theme and reusable UI components",
      "Scroll reveal animations and typing effect",
      "Project showcase with detail pages",
      "Accessible, semantic HTML structure"
    ],
    tech: ["HTML", "CSS", "Bootstrap 5", "JavaScript", "Bootstrap Icons"],
    role: "Full-Stack / Frontend Developer",
    outcome: "Created a polished personal brand site that clearly communicates skills, projects, and contact information.",
    github: "https://github.com/",
    demo: ""
  }
];

