type Role = {
  title: string;
  period: string;
  highlights: string[];
  technologies?: string;
};

type Experience = {
  organization: string;
  context: string;
  period?: string;
  roles: Role[];
};

type SkillGroup = {
  title: string;
  items: string[];
};

export const experience: Experience[] = [
  {
    organization: 'Geprom (part of Telefónica Tech)',
    context: 'Industrial software and automotive · Remote',
    period: 'Oct 2025 - Present',
    roles: [
      {
        title: 'Tech Lead',
        period: 'Jun 2026 - Present',
        highlights: [
          'Designed and delivered a shared industrial software foundation with reusable building blocks and extension points. Multiple customers use it, reducing duplication and improving architectural consistency.',
          'Lead technical initiatives for a five-person development team while staying hands-on. Own architecture, project definition, effort estimates, cost analysis, task breakdowns and resource allocation.',
          'Review pull requests, mentor developers and provide technical training and guidance.',
          'Introduced coding agents, reusable skills and specification-driven workflows. Evaluated Claude Code, Codex and OpenCode, including licensing.',
          'Developed and integrated an on-premises chatbot powered by a locally hosted model, with decision-making capabilities and performance tuned for resource-constrained industrial environments.'
        ],
        technologies: '.NET, C#, ASP.NET Core, EF Core, Dapper, PostgreSQL, Oracle, MongoDB, Redis, RabbitMQ, Docker, Docker Compose, Angular, SignalR, Nginx, OpenSpec, AI agents, local models, modular monoliths, microservices'
      },
      {
        title: 'Software Engineer',
        period: 'Oct 2025 - May 2026',
        highlights: [
          'Delivered end-to-end software for industrial and automotive clients, building code-first .NET and C# APIs in modular monoliths.',
          'Implemented database integrations, migrations, caching and asynchronous service communication.',
          'Managed containerized on-premises installations and production releases on customer infrastructure. Debugged Angular integrations and reviewed Nginx reverse proxy configurations.',
          'Owned technical decisions, reviewed code and trained developers.'
        ],
        technologies: '.NET, C#, ASP.NET Core, EF Core, Dapper, PostgreSQL, Oracle, MongoDB, Redis, RabbitMQ, Docker, Docker Compose, Angular, SignalR, Nginx'
      }
    ]
  },
  {
    organization: 'DNV | GreenPowerMonitor',
    context: 'Renewable energy · Remote',
    roles: [{
      title: 'Software Engineer',
      period: 'Feb 2024 - Oct 2025',
      highlights: [
        'Built and maintained TypeScript microservices for a cloud platform that monitors and manages renewable power plants.',
        'Implemented event-driven integrations with RabbitMQ and worked with MongoDB and ClickHouse for storage and processing.',
        'Worked with Docker and Kubernetes, contributed to architecture and engineering quality, and mentored a junior developer.',
        'Collaborated with the Data team on migrations and processing workflows using Python and Kubeflow. Worked on agentic development and Model Context Protocol (MCP) integration.'
      ],
      technologies: 'TypeScript, Node.js, Python, RabbitMQ, MongoDB, ClickHouse, Docker, Kubernetes, Kubeflow, MCP, distributed systems'
    }]
  },
  {
    organization: 'UVE | Route to Market Data Intelligence',
    context: 'Food industry and data intelligence · Barcelona, Spain',
    roles: [{
      title: 'Software Engineer',
      period: 'Mar 2023 - Feb 2024',
      highlights: [
        'Built maintainable, extensible .NET and C# services, REST APIs and business logic for major food industry clients.',
        'Implemented data access with MySQL, Entity Framework and Dapper. Contributed to technical decisions and customer delivery within a Scrum team.'
      ],
      technologies: '.NET, C#, MySQL, Entity Framework, Dapper, REST APIs, Agile, Scrum'
    }]
  },
  {
    organization: 'Data Crafts',
    context: 'SaaS and web analytics · Barcelona, Spain · Remote',
    roles: [{
      title: 'Full Stack Developer',
      period: 'Mar 2022 - Feb 2023',
      highlights: [
        'Delivered features across the product lifecycle for a startup web analytics platform using TypeScript, React, Next.js and Node.js.',
        'Built and maintained Express APIs backed by MongoDB and integrated Google Analytics and Adobe Analytics data.'
      ],
      technologies: 'TypeScript, JavaScript, React, Next.js, Node.js, Express, MongoDB, REST APIs, Google Analytics API, Adobe Analytics API'
    }]
  }
];

export const teaching: Experience[] = [
  {
    organization: 'UPC Manresa (EPSEM)',
    context: 'Catalonia, Spain',
    roles: [
      {
        title: 'University Professor',
        period: 'Sep 2025 - Feb 2026',
        highlights: [
          'Taught Complementary Technologies II alongside my software engineering work, covering PCB design, Linux system administration and engineering fundamentals.',
          'Designed course materials and paired theory with practical exercises to make complex concepts accessible to engineering students.'
        ]
      },
      {
        title: 'University Engineering Mentor',
        period: 'Sep 2021 - Feb 2022',
        highlights: [
          'Mentored ICT Systems Engineering students in programming fundamentals, including object-oriented, functional and concurrent programming.',
          'Helped students develop problem-solving skills in programming, mathematics and physics.'
        ]
      }
    ]
  }
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming Languages',
    items: ['C#', 'TypeScript', 'JavaScript', 'Python', 'C']
  },
  {
    title: 'Backend and API Development',
    items: ['.NET', 'ASP.NET Core', 'Node.js', 'Express', 'REST APIs', 'API design', 'Entity Framework Core', 'Entity Framework', 'Dapper', 'Code-first development', 'Business logic', 'System integrations']
  },
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'Angular debugging and integrations']
  },
  {
    title: 'Databases, Messaging and Real-Time',
    items: ['PostgreSQL', 'Oracle', 'MongoDB', 'MySQL', 'ClickHouse', 'Redis', 'RabbitMQ', 'SignalR', 'Database integrations', 'Data migrations', 'Caching']
  },
  {
    title: 'Software Architecture',
    items: ['Modular monoliths', 'Microservices', 'Distributed systems', 'Event-driven architecture', 'Reusable software foundations', 'Extensibility', 'Asynchronous communication', 'Maintainability', 'Product engineering']
  },
  {
    title: 'Infrastructure and Deployment',
    items: ['Docker', 'Docker Compose', 'Kubernetes', 'Nginx', 'Linux', 'Cloud applications', 'On-premises deployment', 'Production releases']
  },
  {
    title: 'Data Engineering',
    items: ['Python', 'Kubeflow', 'Data migrations', 'Data processing', 'Analytics integrations']
  },
  {
    title: 'Technical Leadership',
    items: ['Technical planning', 'Technical decision-making', 'Project ownership', 'End-to-end development', 'Effort estimation', 'Cost analysis', 'Task breakdown', 'Resource allocation', 'Pull request reviews', 'Developer mentoring', 'Technical training', 'Knowledge sharing', 'Agile', 'Scrum']
  }
];
