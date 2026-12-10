import { sitePath } from '../sitePath.js'

export const projects = [
  {
    number: '01',
    id: 'decisionera',
    section: 'engineering',
    featured: true,
    category: 'Hackathon · AI',
    date: 'November 2025',
    title: 'Decisionera',
    description:
      'Led a four-person team in a 24-hour hackathon to shape a mental-health-conscious, AI-powered decision platform.',
    outcome:
      'Set project scope, assigned roles, taught Git collaboration workflows, and helped the team deliver a working demo on deadline.',
    role: 'Team lead',
    tags: ['Team leadership', 'AI', 'Technica 2025'],
  },
  {
    number: '02',
    id: 'finlytics',
    section: 'engineering',
    featured: true,
    category: 'Full-stack web app · Personal finance',
    date: 'January – December 2025',
    title: 'Finlytics',
    description:
      'An all-in-one personal finance app for expense tracking, budgets, savings goals, investments, and AI-powered insights. Built with React and FastAPI, using MySQL and integrations including Plaid, Polygon, Financial Modeling Prep, and Stripe.',
    outcome:
      'Contributed frontend development, UI/UX design, and product conceptualization; teammates led backend, database, and integration work.',
    role: 'Frontend · UI/UX · Product concept',
    tags: ['React', 'FastAPI', 'MySQL', 'Plaid', 'API integrations'],
    repo: 'https://github.com/TPearson707/Fin-lytics',
  },
  {
    number: '03',
    id: 'quantum-key-distribution',
    section: 'engineering',
    featured: true,
    category: 'Quantum computing · Research',
    date: 'May 2026',
    title: 'BB84 Quantum Key Distribution with Quantum RNG',
    description:
      'Implemented the BB84 quantum key distribution protocol, comparing IBM Quantum-generated random numbers against pseudorandom generation across eavesdropping scenarios.',
    outcome:
      'Interactive demos show how a compromised pseudorandom seed can let an eavesdropper predict bases and avoid detection. The repository also includes encryption and attack-detection tests.',
    role: 'Co-developer · MATH 490',
    tags: ['Python', 'Qiskit', 'IBM Quantum', 'Cryptography', 'Unit testing'],
    repo: 'https://github.com/kakujodai/RNG_BB84',
  },
  {
    number: '04',
    id: 'heart-disease',
    section: 'engineering',
    category: 'Machine learning · Healthcare',
    date: 'Academic research',
    title: 'Predicting Heart Disease',
    description:
      'Built a hybrid Naïve Bayes and kernel density estimation model to predict heart disease from real-world health data.',
    outcome:
      'Combined categorical and continuous-feature modeling to balance classification performance with computational efficiency.',
    role: 'Research project',
    tags: ['Python', 'Naïve Bayes', 'Health data'],
    resources: [{ href: sitePath('docu/HeartPrediction.pdf'), label: 'Read paper' }],
  },
  {
    number: '05',
    id: 'cellular-automata',
    section: 'engineering',
    category: 'Computational mathematics · Research',
    date: 'Academic research',
    title: 'Zero Locations and Growth Rate Dimensions for Non-Zero Elements in Cellular Automata',
    description:
      'Studied space-time diagrams of one-dimensional cellular automata over modular alphabets. The team derived a non-recursive formula for cell values and used number theory to identify where zero-valued cells occur.',
    outcome:
      'Pairing multiplicative inverses reduced the cases needed to map zero locations. The results also show the growth-rate dimension approaching 2 as the prime power increases.',
    role: 'Research team of five · Mentor: Dr. Michael Bardzell',
    tags: ['Cellular automata', 'Number theory', 'Fractal dimensions'],
    image: sitePath('images/ZeroLocations.jpeg'),
    imageAlt: 'Poster about zero locations and growth rate dimensions in cellular automata',
    resources: [
      { href: sitePath('images/ZeroLocations.jpeg'), label: 'View poster' },
      {
        href: sitePath('docu/Investigations%20of%20Fractal%20Dimensions%20in%20Cellular%20Automata.pdf'),
        label: 'Read paper',
      },
    ],
  },
  {
    number: '06',
    id: 'language-model-bias',
    section: 'engineering',
    category: 'Responsible AI · Research',
    date: 'Academic research',
    title: 'Exploration of Hidden Gender Bias in Large-Language Models',
    description:
      'Tested how ChatGPT-3.5, GPT-4, and Gemini resolved ambiguous pronouns in academic and workplace prompts. Compared four prompt permutations across 11 prompts with occupational data from the U.S. Bureau of Labor Statistics and NCES.',
    outcome:
      'The models often reflected occupational gender stereotypes—for example, associating nurses and secretaries with women and professors and coaches with men. Follow-up questions rarely changed initial answers.',
    role: 'Independent researcher · Mentor: Dr. Xiaohong Wang',
    tags: ['Large language models', 'AI ethics', 'Prompt design', 'Data analysis'],
    image: sitePath('images/HiddenGenderBias.jpeg'),
    imageAlt: 'Poster presenting research on hidden gender bias in large language models',
    resources: [{ href: sitePath('images/HiddenGenderBias.jpeg'), label: 'View poster' }],
  },
  {
    number: '07',
    id: 'healthcare-fatigue',
    section: 'engineering',
    category: 'AI · Healthcare',
    date: 'Academic research',
    title: 'AI and Workplace Fatigue in Healthcare',
    description:
      'Reviewed how AI might help monitor staff stress and reduce work-related fatigue in healthcare settings.',
    outcome:
      'Considered data privacy, accountability, and ethical implementation alongside potential benefits to staff and patient outcomes.',
    role: 'Literature review',
    tags: ['Artificial intelligence', 'Healthcare', 'Ethics'],
  },
  {
    number: '08',
    id: 'maryland-beps-proposal',
    section: 'engineering',
    category: 'Research & startup proposal',
    date: 'Proposal',
    title: 'Emissions Reporting & Compliance Software for Maryland BEPS',
    description:
      'Proposed a SaaS concept to streamline Maryland Building Energy Performance Standards reporting, including a planned ENERGY STAR Portfolio Manager integration for data collection, validation, and reporting.',
    outcome:
      'This remained a research and startup-development proposal and was not launched. I did not pursue the opportunity because I had already received a research grant.',
    role: 'Proposal author',
    tags: ['SaaS concept', 'BEPS', 'API integration', 'Research proposal'],
    resources: [{ href: sitePath('docu/Emissions%20Grant%20Proposal%20.pdf'), label: 'View proposal' }],
  },
  {
    number: '09',
    id: 'stock-portfolio-management',
    section: 'engineering',
    category: 'Database systems · Web app',
    date: 'Academic project',
    title: 'Stock Portfolio Management System',
    description:
      'A web app for investors and financial advisors to track holdings, record trades, review portfolio performance, and explore market data, with role-based access for different user types.',
    outcome:
      'Built with PHP, MySQL, JavaScript, and Chart.js as a database systems project.',
    role: 'Team project',
    tags: ['PHP', 'MySQL', 'JavaScript', 'Chart.js', 'Database design'],
    repo: 'https://github.com/Jairik/Stock-Portfolio-Management',
  },
  {
    number: '10',
    id: 'fujifilm-xc1-marketing-plan',
    section: 'mba',
    category: 'MBA coursework · Marketing management',
    date: 'MRKT 600',
    title: 'Fujifilm X-C1 Creator Marketing Plan',
    description:
      'Developed a launch plan for a proposed $999 camera aimed at creators ages 18–34, covering market sizing, positioning, pricing, distribution, communications, schedule, and measurement.',
    outcome:
      'Modeled a 100,000-unit first-year goal, a $5.41M Americas launch budget, and break-even at about 16,100 units—64% of the regional target.',
    role: 'Individual project · UMGC MBA',
    tags: ['Market analysis', 'Positioning', 'Budgeting', 'Launch planning'],
    resources: [{ href: sitePath('docu/MRKT%20600%20-%20Marketing%20Plan.pdf'), label: 'View marketing plan' }],
  },
]
