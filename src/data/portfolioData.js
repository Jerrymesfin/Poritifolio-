export const PROFILE = {
  name: 'Eyerusalem Mesfin',
  shortName: 'Eyerusalem M.',
  title: 'Fourth-Year Software Engineering Student at BiT | Aspiring Full-Stack Developer',
  roleLines: [
    'Fourth-Year Software Engineering Student at BiT',
    'Aspiring Full-Stack Developer',
  ],
  location: 'Ethiopia',
  institution: 'Bahir Dar Institute of Technology (BiT)',
  photoPath: '/assets/profile.png',
  cvPath: null, // Set to '/assets/cv.pdf' when a CV file is ready to connect
  email: 'eyum0553@gmail.com',
  github: 'https://github.com/Jerrymesfin',
  linkedin: 'https://www.linkedin.com/in/eyerusalem-mesfin-671379360',
 

heroIntro:
  'I build practical web applications that solve real-world problems, combining modern frontend technologies, backend development, and AI-assisted tools to turn ideas into working solutions.',

  aboutParagraphs: [
    'I am a fourth-year Software Engineering student at Bahir Dar Institute of Technology (BiT) in Ethiopia, interested in building practical digital solutions through web development, artificial intelligence, and modern technologies.',
    'I develop full-stack applications with AI-assisted development tools while continuously strengthening my technical foundation, problem-solving ability, and independence as an aspiring full-stack developer.',
  ],
  interests: [
    'Full-Stack Web Development',
    'React Development',
    'Artificial Intelligence',
    'Web Security',
    'Mobile Application Development',
  ],
};

export const INTEREST_CATEGORIES = [
  {
    id: 'modern-web',
    title: 'Modern Web Development',
    description:
      'Exploring end-to-end web engineering practices for building reliable, responsive digital products.',
    items: [
      {
        name: 'Full-Stack Development',
        description:
          'Connecting responsive user interfaces with server-side logic and persistent data.',
      },
      {
        name: 'Modern Frontend Technologies',
        description:
          'Building clean, accessible, component-driven interfaces with modern web tools.',
      },
      {
        name: 'Backend Development',
        description:
          'Learning server-side architecture, request handling, and core application logic.',
      },
      {
        name: 'API Integration',
        description:
          'Connecting applications with external services and structured data endpoints.',
      },
    ],
  },
  {
    id: 'ai-emerging',
    title: 'Artificial Intelligence and Emerging Technologies',
    description:
      'Following advances in applied AI and exploring how intelligent capabilities fit into modern software.',
    items: [
      {
        name: 'Generative AI',
        description:
          'Exploring how generative models assist with content, code, and digital workflows.',
      },
      {
        name: 'Large Language Models (LLMs)',
        description:
          'Learning how foundation language models process context and support software tasks.',
      },
      {
        name: 'Retrieval-Augmented Generation (RAG)',
        description:
          'Studying patterns for grounding AI outputs with relevant external knowledge.',
      },
      {
        name: 'AI Agents and Agentic AI',
        description:
          'Exploring multi-step tool use and goal-oriented AI system workflows.',
      },
      {
        name: 'AI-powered Applications',
        description:
          'Investigating practical ways to integrate AI features into user-facing software.',
      },
      {
        name: 'Prompt Engineering',
        description:
          'Practicing structured prompting techniques to guide clearer, more reliable outputs.',
      },
    ],
  },
  {
    id: 'other-tech',
    title: 'Other Technology Interests',
    description:
      'Essential software disciplines that support secure, maintainable, and scalable applications.',
    items: [
      {
        name: 'Web Security',
        description:
          'Learning common web vulnerabilities and defensive coding practices.',
      },
      {
        name: 'Mobile Application Development',
        description:
          'Exploring mobile-first experiences and cross-platform app concepts.',
      },
      {
        name: 'Software Architecture',
        description:
          'Studying how to design modular, maintainable, and scalable systems.',
      },
      {
        name: 'Database Systems',
        description:
          'Exploring data modeling, querying, and reliable information storage.',
      },
    ],
  },
];


export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
 { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];


export const HERO_HIGHLIGHTS = [
  {
    id: 'projects',
    value: 'Featured Work',
    label: 'Projects',
    caption: 'PharmaLink Ethiopia, Shopora, VibeSpace, TaskFlow',
  },
  {
    id: 'technologies',
    value: 'JavaScript & React',
    label: 'Technologies',
    caption: 'Modern web interfaces & full-stack foundations',
  },
  {
    id: 'experience',
    value: 'CodeAlpha & FinWise',
    label: 'Experience',
    caption: 'Internship & 12-day Addis Ababa program',
  },
  {
    id: 'interests',
    value: 'Web, AI & Security',
    label: 'Areas of Interest',
    caption: 'Full-stack, AI, web security & mobile development',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'web-frontend',
    title: 'Web & Frontend Development',
    description:
      'Core technologies I use to build clean, responsive user interfaces and modern web experiences.',
    items: [
      'JavaScript',
      'React',
      'HTML5 & CSS3',
      'Tailwind CSS',
      'Vite',
      'Responsive Design',
    ],
  },
  {
    id: 'fullstack-engineering',
    title: 'Full-Stack & Engineering Focus',
    description:
      'Foundational areas I am actively developing and applying across academic and personal projects.',
    items: [
      'Full-Stack Development',
      'AI-Assisted Development',
      'Web Security',
      'Mobile Application Development',
    ],
  },
  {
    id: 'learning-interests',
    title: 'AI & Continuous Growth',
    description:
      'Key areas driving my technical curiosity, problem-solving practice, and future engineering goals.',
    items: [
      'Artificial Intelligence',
      'Practical Digital Solutions',
      'Software Engineering Fundamentals',
      'Problem Solving',
    ],
  },
];


export const PROJECTS = [
  {
    id: 'pharmalink-ethiopia',
    name: 'PharmaLink Ethiopia',
    featured: true,
    badge: 'Flagship Project',
    category: 'Healthcare Technology',
    summary:
      'A full-stack medicine discovery and pharmacy availability platform designed for Ethiopia. It helps users search for medicines, find pharmacies, and check reported availability, while providing pharmacy inventory management capabilities.',
    technologies: [
      'React',
      'Vite',
      'Node.js',
      'Express.js',
      'MySQL',
      'REST API',
    ],
    githubUrl: 'https://github.com/Jerrymesfin/PharmaLink-Ethiopia',
    detailsSections: [
      {
        label: 'Problem & Solution',
        value:
          'Finding a medicine can require contacting or visiting multiple pharmacies. PharmaLink brings medicine search and pharmacy availability information into one platform.',
      },
      {
        label: 'Key Features',
        value:
          'Medicine search, pharmacy availability listings, pharmacy inventory management, and administrative pharmacy verification.',
      },
      {
        label: 'Technology',
        value:
          'React and Vite for the frontend, Node.js and Express.js for backend services, and MySQL for data storage.',
      },
    ],
  },
  {
    id: 'shopora',
    name: 'Shopora',
    featured: false,
    category: 'E-Commerce Application',
    summary:
      'A full-stack e-commerce application that provides an online shopping experience. Users can browse and search products, explore categories, manage shopping carts, create accounts, and place orders through a checkout workflow.',
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MySQL',
    ],
    githubUrl: 'https://github.com/Jerrymesfin/CodeAlpha_Shopora',
    detailsSections: [
      {
        label: 'Key Features',
        value:
          'Product browsing, product details, search, categories, shopping cart management, user registration and login, checkout, and order processing.',
      },
      {
        label: 'Technology',
        value:
          'HTML, CSS, and JavaScript on the frontend, with Node.js, Express.js, and MySQL on the backend.',
      },
    ],
  },
  {
    id: 'vibespace',
    name: 'VibeSpace',
    featured: false,
    category: 'Social Networking Platform',
    summary:
      'A full-stack social networking application where users can create posts, interact through likes and comments, save content, follow other users, and manage their profiles.',
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MySQL',
    ],
    githubUrl: 'https://github.com/Jerrymesfin/CodeAlpha_VibeSpace',
    detailsSections: [
      {
        label: 'Key Features',
        value:
          'User authentication, post creation and management, likes, comments, saved posts, user following, and profile management.',
      },
      {
        label: 'Technology',
        value:
          'Frontend web technologies, Node.js, Express.js, and MySQL.',
      },
    ],
  },
  {
    id: 'taskflow',
    name: 'TaskFlow',
    featured: false,
    category: 'Project Management Application',
    summary:
      'A full-stack task and project management platform that helps teams organize projects, assign tasks, monitor progress, and collaborate through comments and task updates.',
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MySQL',
    ],
    githubUrl: 'https://github.com/Jerrymesfin/CodeAlpha_TaskFlow',
    detailsSections: [
      {
        label: 'Key Features',
        value:
          'User authentication, project creation and management, task assignment, task boards, progress tracking, and collaborative comments.',
      },
      {
        label: 'Technology',
        value:
          'HTML, CSS, and JavaScript on the frontend, with Node.js, Express.js, and MySQL on the backend.',
      },
    ],
  },



  {
    id: 'efoy',
    name: 'Efoy (እፎይ)',
    featured: false,
    category: 'Mobile Application · Team Project',
    summary:
      'An offline-first point-of-sale and business management application designed for Ethiopian retailers. It supports sales, inventory management, expense tracking, and profit reporting. I participated as a team member during a 12-day acceleration program in Addis Ababa.',
    technologies: [
      'Flutter',
      'Dart',
      'Isar',
      'Riverpod',
    ],
    githubUrl: 'https://github.com/Jerrymesfin/Efoy',
    detailsSections: [
      {
        label: 'Project Overview',
        value:
          'Efoy is designed to help Ethiopian shop owners manage daily business operations using an offline-first mobile application.',
      },
      {
        label: 'Key Features',
        value:
          'Point-of-sale operations, inventory tracking, credit and receivables, expense management, profit tracking, and business reports.',
      },
      {
        label: 'My Involvement',
        value:
          'Participated as a team member in a 12-day acceleration program in Addis Ababa, contributing to the team project.',
      },
      {
        label: 'Technology',
        value:
          'Flutter and Dart, with Isar for local data storage and Riverpod for state management.',
      
        },
        ],
  },
];

export const EXPERIENCES = [
  {
    id: 'codealpha',
    title: 'Full Stack Development Intern',
    organization: 'CodeAlpha',
    location: 'Remote',
    period: 'July 10 – August 10, 2026',
    summary:
      'Completed the CodeAlpha Full Stack Development Internship, gaining practical experience through hands-on software development tasks and projects while strengthening my full-stack development skills.',
  },
  {
    id: 'finwise',
    title: 'FinWise Acceleration Bootcamp',
    organization: 'Entrepreneurship Development Institute (EDI)',
    location: 'Addis Ababa, Ethiopia',
    period: 'April 14–25, 2026',
    summary:
      'Participated in a 12-day FinWise Acceleration Bootcamp focused on fintech ecosystems, design thinking, lean startup validation, digital payments, cybersecurity, regulatory compliance, market growth strategies, and investment readiness.',
  },
];


export const EDUCATION = {
  degree: 'Fourth-Year Software Engineering Student',
  institution: 'Bahir Dar Institute of Technology (BiT)',
  location: 'Ethiopia',
  period: 'Undergraduate Program',
  note: 'Studying Software Engineering at Bahir Dar Institute of Technology (BiT), with strong interest in Full-Stack Web Development, React Development, Artificial Intelligence, Web Security, and Mobile Application Development.',
};
