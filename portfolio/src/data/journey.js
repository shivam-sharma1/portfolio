// Content mirrors the resume PDF; keep the two in sync when either changes.
export const journeyStops = [
  {
    id: "juet",
    icon: "🎓",
    color: "var(--green)",
    period: "2018 – 2022",
    org: "Jaypee University of Engineering and Technology",
    role: "B.Tech, Computer Science and Engineering",
    place: "Guna",
    story: "Where it started: fundamentals, curiosity and a lot of late-night maggie and chai.",
    points: ["GPA 7.2"],
    tags: [],
  },
  {
    id: "alphastream",
    icon: "🌱",
    color: "var(--blue)",
    period: "Feb 2022 – Apr 2023",
    org: "alphastream.ai",
    role: "Member of Technical Staff 1",
    place: "Bangalore",
    story: "First job: React interfaces and Python services for finance data.",
    points: [
      "Shipped 50+ React UI features: context menus, navigation, hooks and annotation tools",
      "Shaped a grid-based frontend architecture with the team",
      "Maintained a Flask gateway in a finance data-extraction pipeline (SFTP, REST, metadata)",
      "Built a full-stack text summarizer in Python",
    ],
    tags: ["React", "Flask", "Python"],
  },
  {
    id: "mercedes",
    icon: "🛠️",
    color: "var(--orange)",
    period: "Apr 2023 – May 2025",
    org: "Mercedes-Benz Research and Development India",
    role: "Full Stack Engineer (Technical Consultant)",
    place: "Bangalore",
    story: "Full-stack range: Django, Spring Boot and serverless Node.js on AWS.",
    projects: [
      {
        name: "ACID",
        points: [
          "Django app validating XML files up to 100 MB, with Excel reports",
          "Moved it from on-prem to AWS using CDK with minimal downtime",
        ],
      },
      {
        name: "UAM",
        points: [
          "Spring Boot role-based access APIs with dynamic privileges",
          "Zero-downtime Liquibase migrations and Hazelcast caching",
        ],
      },
      {
        name: "iTrans",
        points: [
          "Node.js microservice APIs on AWS SAM, tested with Jest",
          "GitHub Actions CI/CD, plus database indexing and query tuning",
        ],
      },
    ],
    tags: ["Python", "Django", "Spring Boot", "PostgreSQL", "Node.js", "AWS CDK", "AWS SAM"],
  },
  {
    id: "bmw",
    icon: "🚀",
    color: "var(--pink)",
    period: "May 2025 – Present",
    org: "BMW Techworks India",
    role: "Cloud Developer, Senior Associate",
    place: "Pune",
    current: true,
    story: "Building the backbone of a connected AI platform and an event-driven order system.",
    projects: [
      {
        name: "CAIP · Connected AI Platform",
        points: [
          "NestJS and MongoDB backend with a highly available AWS release pipeline",
          "Enterprise RBAC with JWT, refresh tokens and API keys",
          "REST APIs for user lifecycle and space resource management",
        ],
      },
      {
        name: "OMS · Order Management System",
        points: [
          "Event-driven NestJS monorepo: REST API plus an async worker",
          "Pluggable BullMQ / AWS SQS queues and a resumable order state machine",
          "OPA policy-as-code auth, structured logging and hardened Helm charts for Kubernetes",
        ],
      },
    ],
    tags: ["NestJS", "MongoDB", "AWS", "BullMQ", "SQS", "OPA", "Kubernetes", "Helm"],
  },
];
