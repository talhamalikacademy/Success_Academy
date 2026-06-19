export const coursesDetailData = {
  'frontend-dev': {
    id: 'frontend-dev',
    tag: 'Beginner Friendly',
    title: 'Frontend Web Development Masterclass',
    subtitle: 'Learn HTML, CSS, JavaScript, React and modern frontend skills by building real-world projects.',
    image: '/images/frontend_dev.png',
    metrics: [
      { label: 'Duration', val: '20 Hours', desc: 'At your own pace' },
      { label: 'Lessons', val: '120+ Videos', desc: 'High Definition lectures' },
      { label: 'Projects', val: '10 Real Projects', desc: 'Portfolio ready' },
      { label: 'Access', val: 'Lifetime Access', desc: 'Unlimited updates' }
    ],
    overview: [
      'This Frontend Masterclass is built to take you from writing your first line of HTML to deploying advanced React web applications. You will learn modern industry standards, layout styling structures, and programming paradigms.',
      'Whether you are looking to change careers, boost your design work with coding capabilities, or build your own SaaS mockups, this curriculum provides the exact technical pipeline needed in modern product engineering.'
    ],
    included: [
      'HD Video Lessons (120+ Videos)',
      '10 Practical Portfolio Projects',
      'Downloadable Cheat Sheets & Boilerplates',
      'Verified Completion Certificate',
      'Lifetime Curriculum Updates'
    ],
    previewLessons: [
      { id: 1, title: 'Introduction to HTML & Web Structure', duration: '12:30' },
      { id: 2, title: 'Understanding CSS Flexbox Layouts', duration: '18:20' },
      { id: 3, title: 'Introduction to JavaScript Variables & Data Types', duration: '15:45' },
      { id: 4, title: 'Building Components & Managing State in React', duration: '22:10' }
    ],
    curriculumData: [
      {
        id: 'mod1', number: 'MODULE 01', title: 'HTML & CSS Fundamentals',
        lessons: [
          { name: 'Introduction to HTML & Semantic Tags', duration: '12:30', completed: true },
          { name: 'HTML Document Structure & Metadata', duration: '08:45', completed: true },
          { name: 'CSS Selectors, Cascade, and Specificity', duration: '15:20', completed: false },
          { name: 'Modern CSS Layouts: Flexbox and Grid', duration: '24:10', completed: false }
        ]
      },
      {
        id: 'mod2', number: 'MODULE 02', title: 'JavaScript Essentials',
        lessons: [
          { name: 'JS Execution Stack, Variables & Scope', duration: '15:45', completed: false },
          { name: 'Control Flow, Conditionals & Loops', duration: '12:10', completed: false },
          { name: 'Functions, Arrays, and Object Manipulation', duration: '19:30', completed: false },
          { name: 'DOM Tree Traversal & Event Handling', duration: '22:15', completed: false }
        ]
      },
      {
        id: 'mod3', number: 'MODULE 03', title: 'React Framework Mastery',
        lessons: [
          { name: 'Understanding SPAs & React Architecture', duration: '14:20', completed: false },
          { name: 'Functional Components & Dynamic Props', duration: '18:50', completed: false },
          { name: 'Managing Component State with useState Hook', duration: '22:10', completed: false },
          { name: 'Side Effects & Fetching Data with useEffect', duration: '26:40', completed: false }
        ]
      },
      {
        id: 'mod4', number: 'MODULE 04', title: 'Advanced Projects & Deployment',
        lessons: [
          { name: 'Building a Dynamic E-Commerce Interface', duration: '35:40', completed: false },
          { name: 'State Persistence & Shopping Cart Logic', duration: '28:15', completed: false },
          { name: 'React App Optimization & Performance Checks', duration: '19:50', completed: false },
          { name: 'Deploying React Applications to Vercel & Netlify', duration: '14:30', completed: false }
        ]
      }
    ],
    carouselModules: [
      { id: 'm-1', num: 'Module 01', title: 'HTML5 Semantic Web', desc: 'Build the foundational layout structures, SEO headings, and accessibility nodes.' },
      { id: 'm-2', num: 'Module 02', title: 'Responsive CSS Layouts', desc: 'Master Flexbox, Grid systems, media queries, and premium animations.' },
      { id: 'm-3', num: 'Module 03', title: 'JavaScript Logic Engine', desc: 'Manipulate DOM nodes, fetch dynamic APIs, and structure logical arrays.' },
      { id: 'm-4', num: 'Module 04', title: 'React Core & Hooks', desc: 'Manage local state, build modular components, and deploy custom React hooks.' }
    ],
    instructor: {
      name: 'Talha Malik',
      role: 'Web Developer & Educator',
      initials: 'TM',
      bio: '"Helping students learn modern digital skills through practical projects." Talha specializes in Javascript framework design, server architecture, and SaaS layout modeling. With years of web engineering and student mentorship, he targets clear structures over theoretical lectures.',
      tags: ['# Web Developer', '# AI Enthusiast', '# Creator']
    },
    outcomes: [
      { title: 'Build Real Projects', desc: 'Develop 10 frontend web applications to showcase your logic and styling skills.' },
      { title: 'Master Modern Tools', desc: 'Work with Git, NPM, Vite, React Developer Tools, and Chrome debug setups.' },
      { title: 'Learn Industry Skills', desc: 'Build responsive design layouts, semantic HTML outlines, and clean JS code.' },
      { title: 'Improve Problem Solving', desc: 'Solve logic challenges, debug styling bugs, and structural nesting errors.' },
      { title: 'Create Portfolio', desc: 'Assemble your final deliverables into a premium developer portfolio that gets noticed.' },
      { title: 'Start Freelancing', desc: 'Establish pricing strategies and pitch templates to start offering web services.' }
    ],
    testimonials: [
      { id: 'det-1', name: 'Emily Watson', review: 'This course is stellar. The way Talha breaks down complex React concepts is outstanding. The project-based approach gave me the confidence to apply for front-end roles.', initials: 'EW', color: '#4FC3F7' },
      { id: 'det-2', name: 'Alex Rivera', review: 'From absolute beginner to building a working portfolio, this syllabus covers everything. The video player interface and module structure are extremely clean and premium.', initials: 'AR', color: '#00E5FF' },
      { id: 'det-3', name: 'Kofi Mensah', review: 'Lifetime access and updates made this a no-brainer. The JavaScript DOM and React hooks modules are worth the price alone. Cannot recommend enough!', initials: 'KM', color: '#0288d1' }
    ],
    faqData: [
      { question: 'Is this course beginner friendly?', answer: 'Yes, absolutely! We start from the absolute basics of HTML and web structure. You do not need any prior coding experience to begin this masterclass.' },
      { question: 'How long will I have access?', answer: 'You get lifetime access to all course videos, updates, resource hubs, and chat forums. You can learn at your own pace and revisit modules whenever you want.' },
      { question: 'Do I get project files?', answer: 'Yes. Every project module includes full GitHub repositories, downloadable assets, wireframes, starter boilerplates, and final source code files.' },
      { question: 'Will I receive a certificate?', answer: 'Yes, once you finish all lessons and submit your final portfolio projects, you will receive a verified digital completion certificate from Success.' },
      { question: 'Can I learn on mobile?', answer: 'Absolutely. The Success platform and video player are fully responsive. You can watch lessons, read documentation, and browse the curriculum on any phone or tablet.' }
    ]
  },
  'google-workspace': {
    id: 'google-workspace',
    tag: 'Productivity',
    title: 'Google Workspace Mastery',
    subtitle: 'Master Sheets, Docs, Slides, and Drive to double your team\'s workflow efficiency and administrative capability.',
    image: '/images/google_workspace.png',
    metrics: [
      { label: 'Duration', val: '12 Hours', desc: 'Self-Paced' },
      { label: 'Lessons', val: '65+ Videos', desc: 'High Definition lectures' },
      { label: 'Projects', val: '5 Automation Projects', desc: 'Real-world utility' },
      { label: 'Access', val: 'Lifetime Access', desc: 'Unlimited updates' }
    ],
    overview: [
      'Unlock the full potential of Google Workspace to streamline your daily operations. This course dives deep into Google Sheets formulas, Docs formatting, Slides presentations, and Drive organization.',
      'Designed for professionals, administrators, and teams looking to collaborate efficiently in the cloud without relying on expensive external software.'
    ],
    included: [
      'HD Video Lessons (65+ Videos)',
      '5 Real-World Automation Projects',
      'Downloadable Templates & Scripts',
      'Verified Completion Certificate',
      'Lifetime Curriculum Updates'
    ],
    previewLessons: [
      { id: 1, title: 'Introduction to Google Workspace', duration: '10:00' },
      { id: 2, title: 'Advanced Google Sheets Formulas', duration: '20:15' },
      { id: 3, title: 'Automating Workflows with App Script', duration: '25:30' },
      { id: 4, title: 'Collaborating Effectively in Docs', duration: '15:45' }
    ],
    curriculumData: [
      {
        id: 'mod1', number: 'MODULE 01', title: 'Google Drive & Organization',
        lessons: [
          { name: 'Setting up your Workspace', duration: '10:00', completed: true },
          { name: 'Advanced Search and Filtering', duration: '12:30', completed: true },
          { name: 'Shared Drives & Permissions', duration: '15:20', completed: false },
          { name: 'Data Security and Backup Strategies', duration: '18:10', completed: false }
        ]
      },
      {
        id: 'mod2', number: 'MODULE 02', title: 'Google Sheets Mastery',
        lessons: [
          { name: 'Data Entry and Formatting Best Practices', duration: '14:45', completed: false },
          { name: 'VLOOKUP, INDEX, and MATCH', duration: '22:10', completed: false },
          { name: 'Pivot Tables and Data Visualization', duration: '25:30', completed: false },
          { name: 'Introduction to Google Apps Script', duration: '30:15', completed: false }
        ]
      },
      {
        id: 'mod3', number: 'MODULE 03', title: 'Docs & Slides for Professionals',
        lessons: [
          { name: 'Advanced Formatting in Google Docs', duration: '18:20', completed: false },
          { name: 'Collaborative Editing and Version History', duration: '15:50', completed: false },
          { name: 'Designing Pitch Decks in Slides', duration: '24:10', completed: false },
          { name: 'Integrating Sheets Data into Slides', duration: '20:40', completed: false }
        ]
      }
    ],
    carouselModules: [
      { id: 'm-1', num: 'Module 01', title: 'Drive Architecture', desc: 'Organize files, manage permissions, and secure company data.' },
      { id: 'm-2', num: 'Module 02', title: 'Data Analytics', desc: 'Master advanced Sheets formulas to analyze business metrics.' },
      { id: 'm-3', num: 'Module 03', title: 'Business Presentations', desc: 'Create compelling slide decks and professional documents.' },
      { id: 'm-4', num: 'Module 04', title: 'Workflow Automation', desc: 'Connect Google apps using Apps Script for seamless operations.' }
    ],
    instructor: {
      name: 'Sarah Jenkins',
      role: 'Productivity Expert',
      initials: 'SJ',
      bio: 'Sarah is a certified Google Workspace administrator who helps Fortune 500 companies migrate to the cloud and optimize their digital workflows.',
      tags: ['# Productivity', '# Cloud Expert', '# Automation']
    },
    outcomes: [
      { title: 'Automate Reports', desc: 'Use formulas and scripts to generate automated business reports.' },
      { title: 'Manage Teams', desc: 'Configure secure shared drives for enterprise collaboration.' },
      { title: 'Design Presentations', desc: 'Craft professional pitch decks that win clients.' },
      { title: 'Streamline Communication', desc: 'Integrate Gmail, Calendar, and Meet into a unified workflow.' },
      { title: 'Analyze Data', desc: 'Build complex pivot tables and dynamic dashboards.' },
      { title: 'Increase Efficiency', desc: 'Save hours of manual data entry every week.' }
    ],
    testimonials: [
      { id: 'det-1', name: 'Mark Davis', review: 'The Google Sheets module completely changed how our accounting team operates. We save hours every week now.', initials: 'MD', color: '#34A853' },
      { id: 'det-2', name: 'Lisa Chen', review: 'I thought I knew Google Drive until I took this course. The permission management strategies are a lifesaver.', initials: 'LC', color: '#EA4335' }
    ],
    faqData: [
      { question: 'Do I need a paid Google Workspace account?', answer: 'No, most of the features covered are available on free personal Gmail accounts, though we do discuss enterprise features.' },
      { question: 'Is coding experience required for Apps Script?', answer: 'No prior coding experience is needed. We walk you through script creation step-by-step.' }
    ]
  },
  'mern-stack': {
    id: 'mern-stack',
    tag: 'Full-Stack',
    title: 'MERN Stack Development',
    subtitle: 'Master full-stack JavaScript development using MongoDB, Express, React, and Node.js.',
    image: '/images/mern_stack.png',
    metrics: [
      { label: 'Duration', val: '40 Hours', desc: 'Comprehensive' },
      { label: 'Lessons', val: '200+ Videos', desc: 'End-to-End' },
      { label: 'Projects', val: '3 Major Apps', desc: 'Production level' },
      { label: 'Access', val: 'Lifetime Access', desc: 'Unlimited updates' }
    ],
    overview: [
      'Go beyond the frontend and become a versatile full-stack engineer. This comprehensive bootcamp takes you through building scalable backends with Node.js and Express, designing NoSQL databases with MongoDB, and connecting them to modern React frontends.',
      'By the end of this course, you will be capable of building, securing, and deploying enterprise-level SaaS applications.'
    ],
    included: [
      'HD Video Lessons (200+ Videos)',
      '3 Production-Ready Full-Stack Apps',
      'API Design Patterns & Authentication',
      'Verified Completion Certificate',
      'Lifetime Curriculum Updates'
    ],
    previewLessons: [
      { id: 1, title: 'Introduction to the MERN Architecture', duration: '15:00' },
      { id: 2, title: 'Setting up Node.js and Express Server', duration: '22:15' },
      { id: 3, title: 'Designing MongoDB Schemas with Mongoose', duration: '28:30' },
      { id: 4, title: 'Connecting React to your REST API', duration: '35:45' }
    ],
    curriculumData: [
      {
        id: 'mod1', number: 'MODULE 01', title: 'Backend Fundamentals (Node/Express)',
        lessons: [
          { name: 'Node.js Architecture and Event Loop', duration: '18:00', completed: true },
          { name: 'Building RESTful APIs with Express', duration: '24:30', completed: true },
          { name: 'Middleware and Error Handling', duration: '20:20', completed: false },
          { name: 'API Security best practices', duration: '28:10', completed: false }
        ]
      },
      {
        id: 'mod2', number: 'MODULE 02', title: 'Database Design (MongoDB)',
        lessons: [
          { name: 'NoSQL vs SQL Concepts', duration: '14:45', completed: false },
          { name: 'Data Modeling with Mongoose', duration: '32:10', completed: false },
          { name: 'Advanced Aggregation Pipelines', duration: '35:30', completed: false },
          { name: 'Database Indexing and Performance', duration: '20:15', completed: false }
        ]
      },
      {
        id: 'mod3', number: 'MODULE 03', title: 'Authentication & Security',
        lessons: [
          { name: 'Implementing JWT Authentication', duration: '28:20', completed: false },
          { name: 'Password Hashing with bcrypt', duration: '15:50', completed: false },
          { name: 'OAuth2 and Social Logins', duration: '34:10', completed: false },
          { name: 'Protecting Frontend Routes in React', duration: '22:40', completed: false }
        ]
      }
    ],
    carouselModules: [
      { id: 'm-1', num: 'Module 01', title: 'Backend APIs', desc: 'Build fast and secure REST APIs using Node.js and Express.' },
      { id: 'm-2', num: 'Module 02', title: 'Database Architecture', desc: 'Design scalable NoSQL schemas with MongoDB and Mongoose.' },
      { id: 'm-3', num: 'Module 03', title: 'React Integration', desc: 'Connect frontend clients to your backend endpoints efficiently.' },
      { id: 'm-4', num: 'Module 04', title: 'Deployment', desc: 'Deploy your full stack app to AWS, Heroku, or Render.' }
    ],
    instructor: {
      name: 'James Wilson',
      role: 'Senior Software Engineer',
      initials: 'JW',
      bio: 'James has spent the last decade building high-traffic Node.js applications for FinTech startups. He focuses on scalable architecture and clean API design.',
      tags: ['# Full-Stack', '# Backend', '# Architecture']
    },
    outcomes: [
      { title: 'Build APIs', desc: 'Design robust RESTful APIs capable of handling millions of requests.' },
      { title: 'Manage Data', desc: 'Architect efficient database schemas for complex data relationships.' },
      { title: 'Secure Apps', desc: 'Implement JWT authentication and protect against common web vulnerabilities.' },
      { title: 'Integrate Frontends', desc: 'Seamlessly connect React applications to backend services.' },
      { title: 'Deploy to Cloud', desc: 'Launch full-stack applications on cloud infrastructure like AWS and DigitalOcean.' },
      { title: 'Ace Interviews', desc: 'Gain the technical depth needed to pass senior full-stack engineering interviews.' }
    ],
    testimonials: [
      { id: 'det-1', name: 'Rachel Green', review: 'The MERN stack course bridged the gap between frontend and backend for me. Building the E-commerce project from scratch was incredible.', initials: 'RG', color: '#68A063' },
      { id: 'det-2', name: 'Omar Little', review: 'James explains JWT authentication and middleware better than any documentation I have ever read.', initials: 'OL', color: '#F7DF1E' }
    ],
    faqData: [
      { question: 'Do I need frontend experience?', answer: 'Yes, basic knowledge of React, HTML, and CSS is highly recommended before taking this full-stack course.' },
      { question: 'Will we learn GraphQL?', answer: 'This course focuses on REST API design. GraphQL is covered in a separate advanced module.' }
    ]
  },
  'graphic-design': {
    id: 'graphic-design',
    tag: 'Design',
    title: 'Creative Graphic Design',
    subtitle: 'Learn typography, color theory, branding, and vector illustration techniques to build premium visuals.',
    image: '/images/graphic_design.png',
    metrics: [
      { label: 'Duration', val: '18 Hours', desc: 'Creative Paced' },
      { label: 'Lessons', val: '85+ Videos', desc: 'Design-focused' },
      { label: 'Projects', val: '8 Brand Identities', desc: 'Portfolio ready' },
      { label: 'Access', val: 'Lifetime Access', desc: 'Unlimited updates' }
    ],
    overview: [
      'Transform your creative ideas into professional visual assets. This course covers the fundamental principles of design, including color theory, typography, composition, and grid systems.',
      'You will master industry-standard tools like Adobe Illustrator, Photoshop, and Figma to create stunning brand identities, UI wireframes, and marketing materials.'
    ],
    included: [
      'HD Video Lessons (85+ Videos)',
      '8 Brand Identity Projects',
      'Premium Font & Asset Packs',
      'Verified Completion Certificate',
      'Lifetime Curriculum Updates'
    ],
    previewLessons: [
      { id: 1, title: 'Introduction to Color Theory and Psychology', duration: '14:00' },
      { id: 2, title: 'Mastering the Pen Tool in Illustrator', duration: '21:15' },
      { id: 3, title: 'Typography Layout and Grid Systems', duration: '18:30' },
      { id: 4, title: 'Designing a Complete Brand Identity', duration: '32:45' }
    ],
    curriculumData: [
      {
        id: 'mod1', number: 'MODULE 01', title: 'Design Foundations',
        lessons: [
          { name: 'Color Theory & Psychology', duration: '14:00', completed: true },
          { name: 'Typography Classification and Pairing', duration: '18:30', completed: true },
          { name: 'Composition and Layout Rules', duration: '15:20', completed: false },
          { name: 'Understanding Negative Space', duration: '12:10', completed: false }
        ]
      },
      {
        id: 'mod2', number: 'MODULE 02', title: 'Vector Illustration (Adobe Illustrator)',
        lessons: [
          { name: 'Mastering the Pen Tool', duration: '21:15', completed: false },
          { name: 'Shape Builder and Pathfinder Techniques', duration: '22:10', completed: false },
          { name: 'Creating Isometric Vectors', duration: '28:30', completed: false },
          { name: 'Exporting Assets for Web and Print', duration: '10:15', completed: false }
        ]
      },
      {
        id: 'mod3', number: 'MODULE 03', title: 'Branding & UI Design',
        lessons: [
          { name: 'Logo Design Process from Sketch to Vector', duration: '32:45', completed: false },
          { name: 'Creating Brand Guidelines', duration: '25:50', completed: false },
          { name: 'UI Wireframing in Figma', duration: '34:10', completed: false },
          { name: 'Prototyping Interactive Layouts', duration: '26:40', completed: false }
        ]
      }
    ],
    carouselModules: [
      { id: 'm-1', num: 'Module 01', title: 'Design Theory', desc: 'Understand the rules of color, type, and composition.' },
      { id: 'm-2', num: 'Module 02', title: 'Vector Mastery', desc: 'Create scalable illustrations and icons using Adobe Illustrator.' },
      { id: 'm-3', num: 'Module 03', title: 'Brand Identity', desc: 'Develop cohesive brand systems including logos and guidelines.' },
      { id: 'm-4', num: 'Module 04', title: 'UI/UX Basics', desc: 'Transition into digital design by wireframing in Figma.' }
    ],
    instructor: {
      name: 'Elena Rostova',
      role: 'Creative Director',
      initials: 'ER',
      bio: 'Elena is an award-winning creative director who has built brand identities for major lifestyle brands across Europe. Her teaching style focuses on timeless design principles.',
      tags: ['# Design', '# Branding', '# Illustrator']
    },
    outcomes: [
      { title: 'Create Logos', desc: 'Design memorable and scalable vector logos from scratch.' },
      { title: 'Build Brands', desc: 'Develop comprehensive brand guidelines for corporate clients.' },
      { title: 'Master Tools', desc: 'Gain fluency in Adobe Illustrator, Photoshop, and Figma.' },
      { title: 'Design Interfaces', desc: 'Craft beautiful and accessible UI wireframes for web and mobile apps.' },
      { title: 'Present Work', desc: 'Learn how to pitch design concepts professionally to stakeholders.' },
      { title: 'Curate Portfolios', desc: 'Assemble a visually stunning Behance portfolio to attract freelance clients.' }
    ],
    testimonials: [
      { id: 'det-1', name: 'Sophie Martin', review: 'Elena\'s explanation of grid systems finally made layout design click for me. My designs look so much more structured now.', initials: 'SM', color: '#FF4081' },
      { id: 'det-2', name: 'David Lee', review: 'The brand identity project was incredible. I used it in my portfolio and landed my first agency job.', initials: 'DL', color: '#7C4DFF' }
    ],
    faqData: [
      { question: 'Do I need Adobe Creative Cloud?', answer: 'Yes, we recommend having access to Adobe Illustrator and Photoshop. Figma is free for UI modules.' },
      { question: 'Do I need to be good at drawing?', answer: 'Not at all! Graphic design relies heavily on geometry, layout, and software skills rather than traditional illustration.' }
    ]
  },
  'ai-content': {
    id: 'ai-content',
    tag: 'AI & Media',
    title: 'AI Content Creation',
    subtitle: 'Leverage advanced AI language and visual models to create professional copy, images, and video assets.',
    image: '/images/ai_content.png',
    metrics: [
      { label: 'Duration', val: '10 Hours', desc: 'Fast Track' },
      { label: 'Lessons', val: '45+ Videos', desc: 'Prompt Engineering' },
      { label: 'Projects', val: '4 Campaigns', desc: 'Marketing ready' },
      { label: 'Access', val: 'Lifetime Access', desc: 'Unlimited updates' }
    ],
    overview: [
      'Step into the future of digital marketing and content production. This course teaches you how to effectively communicate with advanced AI models like ChatGPT, Midjourney, and Claude.',
      'Learn the art of prompt engineering to generate high-converting copywriting, hyper-realistic images, and scalable content strategies that would normally take weeks to produce.'
    ],
    included: [
      'HD Video Lessons (45+ Videos)',
      'Extensive Prompt Libraries',
      'AI Workflow Blueprints',
      'Verified Completion Certificate',
      'Lifetime Curriculum Updates'
    ],
    previewLessons: [
      { id: 1, title: 'Introduction to Generative AI', duration: '11:00' },
      { id: 2, title: 'Advanced Prompt Engineering for Copywriting', duration: '19:15' },
      { id: 3, title: 'Mastering Midjourney for Visuals', duration: '24:30' },
      { id: 4, title: 'Automating Social Media Content Workflows', duration: '16:45' }
    ],
    curriculumData: [
      {
        id: 'mod1', number: 'MODULE 01', title: 'Generative Text & Copywriting',
        lessons: [
          { name: 'The Fundamentals of Prompt Engineering', duration: '11:00', completed: true },
          { name: 'Writing SEO-Optimized Blog Posts with AI', duration: '16:30', completed: true },
          { name: 'Crafting High-Converting Sales Copy', duration: '19:15', completed: false },
          { name: 'Tone and Voice calibration in Language Models', duration: '14:10', completed: false }
        ]
      },
      {
        id: 'mod2', number: 'MODULE 02', title: 'Visual AI Generation',
        lessons: [
          { name: 'Introduction to Midjourney and DALL-E', duration: '15:45', completed: false },
          { name: 'Prompting for Hyper-Realistic Photography', duration: '24:30', completed: false },
          { name: 'Generating Consistent Brand Assets', duration: '21:30', completed: false },
          { name: 'Editing and Upscaling AI Images', duration: '12:15', completed: false }
        ]
      },
      {
        id: 'mod3', number: 'MODULE 03', title: 'Workflow Automation',
        lessons: [
          { name: 'Building Content Pipelines with Zapier and AI', duration: '22:45', completed: false },
          { name: 'Automating Social Media Calendars', duration: '18:50', completed: false },
          { name: 'AI for Video Scripting and Generation', duration: '26:10', completed: false },
          { name: 'Ethical Considerations and Copyright', duration: '14:40', completed: false }
        ]
      }
    ],
    carouselModules: [
      { id: 'm-1', num: 'Module 01', title: 'Text Generation', desc: 'Write compelling copy, articles, and scripts using advanced LLMs.' },
      { id: 'm-2', num: 'Module 02', title: 'Image Synthesis', desc: 'Create stunning visuals and graphics using Midjourney.' },
      { id: 'm-3', num: 'Module 03', title: 'Process Automation', desc: 'String AI tools together to automate entire marketing campaigns.' },
      { id: 'm-4', num: 'Module 04', title: 'AI Video & Audio', desc: 'Generate voiceovers and avatar videos using modern AI suites.' }
    ],
    instructor: {
      name: 'Marcus Chen',
      role: 'AI Strategist',
      initials: 'MC',
      bio: 'Marcus is at the forefront of generative AI applications in marketing. He consults for agencies on how to implement AI workflows that 10x their content output without sacrificing quality.',
      tags: ['# AI', '# Marketing', '# Midjourney']
    },
    outcomes: [
      { title: 'Write Better Prompts', desc: 'Master prompt engineering to get exactly what you need from LLMs.' },
      { title: 'Scale Content', desc: 'Produce months of social media content in a single afternoon.' },
      { title: 'Generate Visuals', desc: 'Create unique, royalty-free images for blogs, ads, and websites.' },
      { title: 'Automate Tasks', desc: 'Connect AI to your workflow to handle repetitive tasks.' },
      { title: 'Enhance SEO', desc: 'Use AI to research keywords and write optimized articles.' },
      { title: 'Boost Creativity', desc: 'Use AI as a brainstorming partner to overcome writer\'s block.' }
    ],
    testimonials: [
      { id: 'det-1', name: 'Sarah Connor', review: 'This course revolutionized my marketing agency. The Midjourney prompting techniques are pure gold.', initials: 'SC', color: '#00BFA5' },
      { id: 'det-2', name: 'Kevin Durant', review: 'I used to spend days writing blog posts. With the workflows taught here, I produce better content in a fraction of the time.', initials: 'KD', color: '#FF9100' }
    ],
    faqData: [
      { question: 'Do I need to pay for AI tools?', answer: 'While there are free alternatives, we highly recommend paid subscriptions to ChatGPT Plus and Midjourney for the best results.' },
      { question: 'Is this a coding course?', answer: 'No, this is focused on using AI interfaces and tools. No programming experience is required.' }
    ]
  },
  'ms-office': {
    id: 'ms-office',
    tag: 'Productivity',
    title: 'MS Office 365 Professional',
    subtitle: 'Excel in corporate workflows with advanced Excel formulas, PowerPoint decks, and Outlook features.',
    image: '/images/ms_office.png',
    metrics: [
      { label: 'Duration', val: '15 Hours', desc: 'Self-Paced' },
      { label: 'Lessons', val: '70+ Videos', desc: 'High Definition lectures' },
      { label: 'Projects', val: '6 Business Cases', desc: 'Corporate ready' },
      { label: 'Access', val: 'Lifetime Access', desc: 'Unlimited updates' }
    ],
    overview: [
      'Become the Office 365 power user every company needs. This course is heavily focused on transforming you into an Excel wizard, capable of handling large datasets, complex financial modeling, and automated dashboards.',
      'Additionally, learn how to craft persuasive PowerPoint presentations and manage enterprise communication effectively through advanced Outlook strategies.'
    ],
    included: [
      'HD Video Lessons (70+ Videos)',
      'Extensive Excel Datasets & Templates',
      'PowerPoint Slide Decks',
      'Verified Completion Certificate',
      'Lifetime Curriculum Updates'
    ],
    previewLessons: [
      { id: 1, title: 'Excel: The Interface and Basic Functions', duration: '12:00' },
      { id: 2, title: 'Excel: Advanced VLOOKUP and XLOOKUP', duration: '22:15' },
      { id: 3, title: 'PowerPoint: Master Slides and Animations', duration: '18:30' },
      { id: 4, title: 'Outlook: Managing Inbox Zero', duration: '14:45' }
    ],
    curriculumData: [
      {
        id: 'mod1', number: 'MODULE 01', title: 'Excel Fundamentals to Advanced',
        lessons: [
          { name: 'Navigation, Formatting, and Basic Math', duration: '12:00', completed: true },
          { name: 'Logical Functions (IF, AND, OR)', duration: '16:30', completed: true },
          { name: 'Lookup Functions (VLOOKUP, HLOOKUP, XLOOKUP)', duration: '22:15', completed: false },
          { name: 'Data Validation and Conditional Formatting', duration: '18:10', completed: false }
        ]
      },
      {
        id: 'mod2', number: 'MODULE 02', title: 'Excel Data Analysis',
        lessons: [
          { name: 'Cleaning Data with Text Functions', duration: '15:45', completed: false },
          { name: 'Mastering Pivot Tables and Pivot Charts', duration: '28:30', completed: false },
          { name: 'Building Interactive Dashboards', duration: '31:30', completed: false },
          { name: 'Introduction to Power Query and Macros', duration: '25:15', completed: false }
        ]
      },
      {
        id: 'mod3', number: 'MODULE 03', title: 'PowerPoint & Corporate Communication',
        lessons: [
          { name: 'Designing Effective Slide Master Templates', duration: '18:45', completed: false },
          { name: 'Advanced Animations and Transitions', duration: '15:50', completed: false },
          { name: 'Outlook: Rules, Quick Steps, and Calendar Management', duration: '24:10', completed: false },
          { name: 'Teams Integration and Collaborative Editing', duration: '16:40', completed: false }
        ]
      }
    ],
    carouselModules: [
      { id: 'm-1', num: 'Module 01', title: 'Excel Data crunching', desc: 'Master complex formulas and data manipulation techniques.' },
      { id: 'm-2', num: 'Module 02', title: 'Pivot & Dashboards', desc: 'Visualize data and build interactive business intelligence dashboards.' },
      { id: 'm-3', num: 'Module 03', title: 'Persuasive Decks', desc: 'Create PowerPoint presentations that capture attention and drive action.' },
      { id: 'm-4', num: 'Module 04', title: 'Enterprise Comm', desc: 'Master Outlook and Teams for flawless corporate communication.' }
    ],
    instructor: {
      name: 'Robert King',
      role: 'Financial Analyst',
      initials: 'RK',
      bio: 'Robert spent 15 years in investment banking before transitioning to corporate training. He brings real-world financial modeling and data analysis scenarios to every Excel lesson.',
      tags: ['# Excel', '# Finance', '# Data']
    },
    outcomes: [
      { title: 'Analyze Data', desc: 'Process and analyze thousands of rows of data in seconds.' },
      { title: 'Build Dashboards', desc: 'Create dynamic Excel dashboards for management reporting.' },
      { title: 'Automate Tasks', desc: 'Use basic Macros and Power Query to automate repetitive reporting.' },
      { title: 'Design Presentations', desc: 'Deliver compelling PowerPoint decks with modern animations.' },
      { title: 'Manage Time', desc: 'Achieve "Inbox Zero" with advanced Outlook rules and quick steps.' },
      { title: 'Boost Employability', desc: 'Excel is the most demanded skill in corporate job postings. Master it here.' }
    ],
    testimonials: [
      { id: 'det-1', name: 'Michael Scott', review: 'I used to do everything manually. The XLOOKUP and Pivot Table modules alone saved me 5 hours a week.', initials: 'MS', color: '#107C41' },
      { id: 'det-2', name: 'Pam Beesly', review: 'Robert\'s approach to PowerPoint design completely changed how I prepare quarterly reviews for my managers.', initials: 'PB', color: '#D83B01' }
    ],
    faqData: [
      { question: 'Do I need the latest version of Office?', answer: 'We recommend Office 365 or Office 2019/2021 to follow along, especially for functions like XLOOKUP.' },
      { question: 'Is this for Mac or PC?', answer: 'The course is recorded on a PC. While most features exist on Mac, some Excel shortcuts and Macro functionalities differ.' }
    ]
  },
  'computer-fundamentals': {
    id: 'computer-fundamentals',
    tag: 'Technology',
    title: 'Fundamentals of Computer',
    subtitle: 'Understand operating systems, hardware architecture, security practices, and network models from the ground up.',
    image: '/images/computer_fundamentals.png',
    metrics: [
      { label: 'Duration', val: '8 Hours', desc: 'Foundational' },
      { label: 'Lessons', val: '30+ Videos', desc: 'Theory & Practice' },
      { label: 'Projects', val: 'Hands-on Labs', desc: 'System Configuration' },
      { label: 'Access', val: 'Lifetime Access', desc: 'Unlimited updates' }
    ],
    overview: [
      'Before writing complex code or configuring cloud servers, you must understand how computers actually work. This course demystifies the black box of computing.',
      'We explore hardware components, how operating systems manage memory, the basics of networking protocols (TCP/IP), and fundamental cybersecurity principles.'
    ],
    included: [
      'HD Video Lessons (30+ Videos)',
      'Hardware Architecture Diagrams',
      'Networking Concept Cheat Sheets',
      'Verified Completion Certificate',
      'Lifetime Curriculum Updates'
    ],
    previewLessons: [
      { id: 1, title: 'How Computers Think: Binary & Logic Gates', duration: '14:00' },
      { id: 2, title: 'Inside the Case: CPU, RAM, and Storage', duration: '18:15' },
      { id: 3, title: 'Operating Systems: Windows vs Linux vs macOS', duration: '22:30' },
      { id: 4, title: 'Introduction to Networking: IP and DNS', duration: '19:45' }
    ],
    curriculumData: [
      {
        id: 'mod1', number: 'MODULE 01', title: 'Hardware & Architecture',
        lessons: [
          { name: 'Binary, Hexadecimal, and Data Representation', duration: '14:00', completed: true },
          { name: 'The CPU: Instruction Cycles and Architecture', duration: '18:15', completed: true },
          { name: 'Memory Hierarchy: Cache, RAM, and SSDs', duration: '15:20', completed: false },
          { name: 'Motherboards and Peripheral Buses', duration: '12:10', completed: false }
        ]
      },
      {
        id: 'mod2', number: 'MODULE 02', title: 'Operating Systems',
        lessons: [
          { name: 'What is an OS? Kernel vs User Space', duration: '16:45', completed: false },
          { name: 'Process Management and Multitasking', duration: '20:10', completed: false },
          { name: 'File Systems and Storage Management', duration: '18:30', completed: false },
          { name: 'Introduction to the Command Line Interface (CLI)', duration: '24:15', completed: false }
        ]
      },
      {
        id: 'mod3', number: 'MODULE 03', title: 'Networking & Security Basics',
        lessons: [
          { name: 'The OSI Model and TCP/IP', duration: '28:45', completed: false },
          { name: 'IP Addressing, Subnets, and DNS', duration: '25:50', completed: false },
          { name: 'Basic Cyber Hygiene and Malware Types', duration: '20:10', completed: false },
          { name: 'Encryption Basics: Symmetric vs Asymmetric', duration: '22:40', completed: false }
        ]
      }
    ],
    carouselModules: [
      { id: 'm-1', num: 'Module 01', title: 'Hardware Architecture', desc: 'Understand the physical components that make computing possible.' },
      { id: 'm-2', num: 'Module 02', title: 'Operating Systems', desc: 'Learn how software interfaces with hardware via the OS kernel.' },
      { id: 'm-3', num: 'Module 03', title: 'Networking', desc: 'Discover how computers communicate across the global internet.' },
      { id: 'm-4', num: 'Module 04', title: 'Security', desc: 'Learn foundational concepts to keep systems and data safe.' }
    ],
    instructor: {
      name: 'Dr. Alan Turing',
      role: 'Computer Scientist',
      initials: 'AT',
      bio: 'Dr. Turing has taught computer architecture at the university level for over 20 years. He is passionate about breaking down complex technical concepts into accessible, easy-to-understand analogies.',
      tags: ['# Hardware', '# CS Basics', '# Systems']
    },
    outcomes: [
      { title: 'Understand Hardware', desc: 'Know exactly what CPU, RAM, and SSDs do and how they interact.' },
      { title: 'Navigate Systems', desc: 'Understand the fundamental differences between major operating systems.' },
      { title: 'Use the CLI', desc: 'Gain confidence navigating the terminal or command prompt.' },
      { title: 'Troubleshoot Networks', desc: 'Understand IP addresses, routers, and how to diagnose basic connectivity issues.' },
      { title: 'Practice Security', desc: 'Implement basic encryption and security hygiene.' },
      { title: 'Prepare for IT', desc: 'Build the foundational knowledge required for CompTIA A+ or IT careers.' }
    ],
    testimonials: [
      { id: 'det-1', name: 'Chris Evans', review: 'I\'ve been using computers my whole life, but this course finally taught me how they actually work under the hood.', initials: 'CE', color: '#4FC3F7' },
      { id: 'det-2', name: 'Natalie Portman', review: 'The networking module was fantastic. I finally understand what an IP address and DNS actually do.', initials: 'NP', color: '#FFB300' }
    ],
    faqData: [
      { question: 'Is this course too basic?', answer: 'It starts from zero, but quickly moves into intermediate concepts like instruction cycles, subnetting, and process management. It is foundational, not necessarily simple.' },
      { question: 'Do I need any special hardware?', answer: 'No, any computer will do. We use software simulators for hardware labs.' }
    ]
  },
  'fundamentals-ai': {
    id: 'fundamentals-ai',
    tag: 'AI & Science',
    title: 'Fundamentals of AI',
    subtitle: 'Dive into machine learning, neural networks, supervised learning, and ethical AI deployment paradigms.',
    image: '/images/fundamentals_ai.png',
    metrics: [
      { label: 'Duration', val: '25 Hours', desc: 'Technical Paced' },
      { label: 'Lessons', val: '90+ Videos', desc: 'Theory & Code' },
      { label: 'Projects', val: '5 ML Models', desc: 'Python based' },
      { label: 'Access', val: 'Lifetime Access', desc: 'Unlimited updates' }
    ],
    overview: [
      'Move beyond using AI tools and understand how they are built. This technical course covers the mathematics and programming behind Machine Learning and Artificial Intelligence.',
      'We start with supervised learning algorithms (regression, classification), move into deep learning and neural networks using PyTorch/TensorFlow, and discuss the ethics and future of AGI.'
    ],
    included: [
      'HD Video Lessons (90+ Videos)',
      'Jupyter Notebook Templates',
      'Python Data Science Crash Course',
      'Verified Completion Certificate',
      'Lifetime Curriculum Updates'
    ],
    previewLessons: [
      { id: 1, title: 'What is AI? History and Taxonomy', duration: '15:00' },
      { id: 2, title: 'Linear Regression: The Math of Prediction', duration: '24:15' },
      { id: 3, title: 'Introduction to Neural Networks', duration: '28:30' },
      { id: 4, title: 'Training your first model in Python', duration: '32:45' }
    ],
    curriculumData: [
      {
        id: 'mod1', number: 'MODULE 01', title: 'Data Science & Python Basics',
        lessons: [
          { name: 'Crash Course in Python for AI', duration: '25:00', completed: true },
          { name: 'Data Manipulation with Pandas & NumPy', duration: '30:30', completed: true },
          { name: 'Data Visualization with Matplotlib', duration: '20:20', completed: false },
          { name: 'Understanding Datasets and Cleaning', duration: '22:10', completed: false }
        ]
      },
      {
        id: 'mod2', number: 'MODULE 02', title: 'Machine Learning Algorithms',
        lessons: [
          { name: 'Supervised vs Unsupervised Learning', duration: '18:45', completed: false },
          { name: 'Linear and Logistic Regression', duration: '35:10', completed: false },
          { name: 'Decision Trees and Random Forests', duration: '32:30', completed: false },
          { name: 'Model Evaluation: Accuracy, Precision, Recall', duration: '25:15', completed: false }
        ]
      },
      {
        id: 'mod3', number: 'MODULE 03', title: 'Deep Learning & Neural Networks',
        lessons: [
          { name: 'Anatomy of a Neural Network', duration: '28:45', completed: false },
          { name: 'Backpropagation and Gradient Descent', duration: '38:50', completed: false },
          { name: 'Building Networks with PyTorch', duration: '45:10', completed: false },
          { name: 'Introduction to CNNs and Computer Vision', duration: '36:40', completed: false }
        ]
      }
    ],
    carouselModules: [
      { id: 'm-1', num: 'Module 01', title: 'Python & Data', desc: 'Master the tools needed to process and visualize large datasets.' },
      { id: 'm-2', num: 'Module 02', title: 'Machine Learning', desc: 'Learn classic statistical algorithms to make predictions from data.' },
      { id: 'm-3', num: 'Module 03', title: 'Deep Learning', desc: 'Build and train multi-layer artificial neural networks.' },
      { id: 'm-4', num: 'Module 04', title: 'AI Ethics', desc: 'Understand bias, alignment, and the societal impacts of AI deployment.' }
    ],
    instructor: {
      name: 'Dr. Fei-Fei Lin',
      role: 'AI Researcher',
      initials: 'FL',
      bio: 'Dr. Lin is an AI researcher focusing on computer vision and ethical machine learning. She bridges the gap between academic research and practical engineering.',
      tags: ['# AI', '# Data Science', '# Python']
    },
    outcomes: [
      { title: 'Code in Python', desc: 'Gain fluency in the primary programming language for AI.' },
      { title: 'Process Data', desc: 'Clean, normalize, and prepare datasets for algorithmic training.' },
      { title: 'Build ML Models', desc: 'Implement regressions, classifiers, and clustering algorithms.' },
      { title: 'Train Neural Networks', desc: 'Design and train deep learning models using modern frameworks.' },
      { title: 'Evaluate Performance', desc: 'Use statistical metrics to judge how well your AI is performing.' },
      { title: 'Understand Architecture', desc: 'Read AI research papers with a foundational understanding of the math.' }
    ],
    testimonials: [
      { id: 'det-1', name: 'Tony Stark', review: 'The explanation of backpropagation was the best I have ever seen. The math finally makes sense to me.', initials: 'TS', color: '#D32F2F' },
      { id: 'det-2', name: 'Bruce Banner', review: 'Transitioning from software engineering to data science felt daunting, but this course provided the perfect stepping stone.', initials: 'BB', color: '#388E3C' }
    ],
    faqData: [
      { question: 'Do I need to be good at math?', answer: 'A basic understanding of algebra and statistics is helpful. We explain the complex calculus and linear algebra conceptually as we go.' },
      { question: 'Is prior programming required?', answer: 'Basic programming experience (in any language) is highly recommended. The Python crash course moves quickly.' }
    ]
  }
};
