export const personalInfo = {
  name: 'Aditya Nikam',
  role: 'Frontend Developer',
  headlineLine1: 'Frontend',
  headlineLine2: 'Developer',
  locationShort: 'Kolhapur, India',
  location: 'Kolhapur, Maharashtra, India',
  email: 'nikama235@gmail.com',
  bio: 'I am a Computer Science Engineering student passionate about frontend development and building modern, user-friendly web applications. I enjoy working with React.js, JavaScript and modern web technologies. I have experience developing AI-powered applications and participating in hackathons. I am continuously improving my development skills and looking for opportunities to grow as a frontend developer.',
  // Optional: set to '/images/profile.jpg' after adding your headshot to public/images/
  avatarUrl: '/images/Aditya.png',
  contactImageUrl: '/images/contact-desk.jpg',
  resumeViewUrl:
    'https://drive.google.com/file/d/13bcsJX97gmBchTVx0ZoJqZY1TqOCpNYI/view?usp=drivesdk',
  resumeDownloadUrl:
    'https://drive.google.com/uc?export=download&id=13bcsJX97gmBchTVx0ZoJqZY1TqOCpNYI',
  social: {
    github: 'https://github.com/adityanikam1363',
    githubLabel: 'github.com/adityanikam1363',
    linkedin: 'https://linkedin.com/in/adityanikam24/',
    linkedinLabel: 'linkedin.com/in/adityanikam24',
    email: 'mailto:nikama235@gmail.com',
  },
};

export const education = [
  {
    id: 'btech',
    duration: '2024–2027',
    institution: 'Dr. D. Y. Patil School of Engineering, Kolhapur',
    degree: 'B.Tech – Data Science Engineering',
    status: 'Currently pursuing',
  },
  {
    id: 'diploma',
    duration: '2021–2024',
    institution: 'Dr. D. Y. Patil Polytechnic, Kolhapur',
    degree: 'Diploma – Computer Engineering',
    status: 'Completed',
  },
];

export const skillGroups = [
  {
    category: 'Frontend Development',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    category: 'Programming Languages',
    items: ['Java', 'Python', 'C / C++'],
  },
  {
    category: 'Backend, APIs & Tools',
    items: ['REST APIs', 'Git and GitHub', 'MongoDB', 'Postman'],
  },
];

export const skills = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'React.js',
  'TypeScript',
  'Tailwind CSS',
  'Java',
  'Python',
  'C / C++',
  'REST APIs',
  'Git and GitHub',
  'MongoDB',
  'Postman',
];

export const projects = [
  {
    id: 'Hammer Time ',
    meta: ' Computer Vision Project · Real-Time Detection, Boundary Analysis',
    title: 'Hammer Time ',
    subtitle: ' AI-Powered Boundary Detection System',
    description:
      ' An intelligent computer vision system designed to detect and analyze boundaries in real-time visual data. Utilizes image processing and AI-based detection techniques to identify boundary regions, improve detection accuracy, and support automated visual analysis',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini API'],
    githubUrl: 'https://github.com/adityanikam1363',
    liveUrl: null,
    image: '/images/hammer-time-hero.jpg',
  },
  {
    id: 'smart-donor',
    meta: '2025 · HTML, CSS, TypeScript, Gemini API, n8n, Twilio',
    title: 'Smart Donor',
    subtitle: 'WhatsApp & IVR Donor Assistance Platform',
    description:
      'WhatsApp chatbot and IVR-based donor assistance system featuring an admin dashboard and seamless Google Sheets integration.',
    tags: ['HTML', 'CSS', 'TypeScript', 'Gemini API', 'n8n', 'Twilio'],
    githubUrl: 'https://github.com/adityanikam1363',
    liveUrl: null,
    image: '/images/call for life 1.webp',
  },
  {
    id: 'E Tongue for Dravya identifier',
    meta: 'E-Tongue Project · Smart Taste Analysis, AI-Based Classification',
    title: 'E Tongue for Dravya Identifier',
    subtitle: 'AI-Powered Agentic Shopping Assistant',
    description:
      'An intelligent taste analysis system designed to identify and classify different taste profiles using sensor-based data and machine learning techniques. Enables automated taste detection, analysis, and classification for smart food quality assessment. ',
    tags: ['React.js', 'AI Agent', 'Voice UI', 'Razorpay'],
    image: '/images/e tongue 1.jpeg',
  },
  {
    id: 'issue-pilot',
    meta: 'Final Year Project · Java 21, Spring Boot, C++, React 19, MongoDB',
    title: 'IssuePilot',
    subtitle: 'Open-Source Issue Recommendation Platform',
    description:
      'Open-source issue recommendation platform delivering personalized issue suggestions powered by custom ranking algorithms.',
    tags: ['Java 21', 'Spring Boot', 'C++', 'React 19', 'MongoDB'],
    githubUrl: 'https://github.com/adityanikam1363',
    liveUrl: null,
    image: '/images/issue-pilot.jpg',
  },
];

export const experience = [
  {
    id: 'SIH internal ',
    period: '2025',
    title: 'SIH internal Hackathon Winner – e Tongue for Dravya Identifier',
    description:
      'An intelligent taste analysis system designed to identify and classify different taste profiles using sensor-based data and machine learning techniques. Enables automated taste detection, analysis, and classification for smart food quality assessment.',
  },
  {
    id: 'prabhal-2024',
    period: '2024',
    title: 'Prabhal Hackathon – Smart Bharat',
    description:
      'Built a multilingual AI-powered rural assistant integrating weather, news, location-based services, and voice guidance using Next.js, TypeScript, Tailwind CSS, and Gemini API.',
  },
  {
    id: 'prarambh-2025',
    period: '2025',
    title: 'Prarambh – Smart Donor',
    description:
      'Developed a WhatsApp chatbot and IVR donor assistance workflow paired with an admin dashboard and Google Sheets sync using TypeScript, Gemini API, n8n, and Twilio.',
  },
  {
    id: 'razorpay-buildathon',
    period: 'Buildathon',
    title: 'Razorpay Buildathon – ShoppingWithAI',
    description:
      'Created an agentic shopping experience supporting text and voice product discovery, smart recommendations, cart management, and Razorpay test checkout.',
  },
  {
    id: 'issuepilot-fyp',
    period: 'Final Year',
    title: 'Final Year Project – IssuePilot',
    description:
      'Architecting a personalized open-source issue recommendation platform using Java 21, Spring Boot, C++, React 19, and MongoDB with ranking algorithms.',
  },
];

export const additionalExperience = [
  'Working on college client website projects.',
  'Leading API testing using Postman.',
  'Collaborating with a team on web development projects.',
];

export const experienceSlides = [
  {
    id: 'recursa-startup',
    number: '01',
    category: 'STARTUP',
    status: 'Current',
    isCurrent: true,
    position: 'Co-Founder & Designated Partner',
    company: 'Recursa Technologies LLP',
    // Set your official Recursa website URL here when ready (e.g., 'https://recursa.in')
    companyUrl: null,
    location: 'Kolhapur, Maharashtra, India',
    period: 'Present',
    description:
      'Co-leading engineering and digital product delivery across SaaS platforms, web and mobile applications, AI automation workflows, and connected IoT initiatives.',
    items: [
      {
        number: '01',
        title: 'Web Development',
        description:
          'Building modern web applications, SaaS platforms and custom software solutions.',
      },
      {
        number: '02',
        title: 'AI & IoT Innovation',
        description:
          'Exploring AI-powered automation, intelligent workflows and industrial IoT product concepts.',
      },
      {
        number: '03',
        title: 'Client Collaboration',
        description:
          'Working with clients from initial requirements and MVP planning through development, testing and deployment.',
      },
    ],
  },
  {
    id: 'additional-experience',
    number: '02',
    category: 'EXPERIENCE',
    status: 'Ongoing',
    isCurrent: false,
    position: 'Web Development & API Testing',
    company: 'College & Team Projects',
    companyUrl: null,
    location: 'Kolhapur, Maharashtra, India',
    period: 'Dates to be added',
    description:
      'Contributing to real-world web development engagements, team delivery workflows, and structured backend API validation alongside engineering coursework.',
    items: [
      {
        number: '01',
        title: 'College Client Websites',
        description: additionalExperience[0],
      },
      {
        number: '02',
        title: 'API Testing Lead',
        description: additionalExperience[1],
      },
      {
        number: '03',
        title: 'Team Collaboration',
        description: additionalExperience[2],
      },
    ],
  },
  {
    id: 'hackathons-activities',
    number: '03',
    category: 'HACKATHONS',
    status: '2024–2025',
    isCurrent: false,
    position: 'Hackathons & Buildathons',
    company: 'Engineering Competitions & Final Year Work',
    companyUrl: null,
    location: 'India',
    period: '2024 – Present',
    description:
      'Highlights from competitive hackathons, buildathons, and academic engineering builds focused on AI-powered applications, automation, and full-stack development.',
    items: experience.map((item, index) => ({
      number: String(index + 1).padStart(2, '0'),
      title: `${item.title} (${item.period})`,
      description: item.description,
    })),
  },
];
