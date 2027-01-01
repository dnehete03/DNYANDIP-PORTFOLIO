/**
 * Verified Portfolio Data for Dnyandip Subhash Nehete
 * Combined Data Analytics / Data Science & MERN Stack Developer profile
 * verified strictly from official resumes.
 */

export const personalInfo = {
  name: "Dnyandip Subhash Nehete",
  shortName: "Dnyandip Nehete",
  initials: "DN",
  role: "MERN Stack & Data Analytics",
  rotatingSubtitles: [
    "MERN Stack Developer",
    "Aspiring Data Analyst",
    "Data Science with AI & ML Trainee",
    "React, Node.js, Power BI & SQL",
  ],
  subRole: "MERN Stack & Data Analytics • MongoDB, Express, React, Node.js, SQL, Python, Power BI & Excel",
  tagline: "Building full-stack MERN web applications and turning raw data into clear business insights with SQL, Python, Power BI, Tableau, and MS Excel.",
  bio: "Integrated MCA graduate (CGPA 8.94/10) and aspiring MERN Stack Developer & Data Analyst with hands-on skills in MongoDB, Express.js, React.js, Node.js, SQL, Python, Power BI, Tableau, and MS Excel. Built full-stack MERN applications and interactive sales dashboards, and currently pursuing Data Science with AI and ML training at Yes Infotech, Pune.",
  about: "I am Dnyandip Subhash Nehete, an Integrated MCA graduate (2026, CGPA 8.94/10) from the Institute of Management and Research, Jalgaon, based in Pune, India. My portfolio focuses on MERN Stack & Data Analytics — combining full-stack development (MongoDB, Express.js, React.js, Node.js, TypeScript, REST APIs) with practical data analytics and visualization (SQL, Python, Power BI, Tableau, and MS Excel).",
  location: "Pune, Maharashtra, India",
  address: "D1 403, Kul Ecoloch, Mahalunge, Pune, MH, India 411045",
  email: "dnyandip40@gmail.com",
  phone: "+91 7558385525",
  availability: "Open to Work • Actively Looking for Opportunities",
  isAvailable: true,
  avatar: "/images/dnyandip-profile.jpg",
  resumeUrl: "/resume/Dnyandip_Nehete_Resume.pdf",
  languages: ["English", "Hindi", "Marathi"],
  interests: ["Traveling", "Music Enthusiast", "Digital Explorer"],
  socials: {
    github: "https://github.com/dnehete03",
    linkedin: "https://www.linkedin.com/in/dnyandip-nehete-229a76360",
    email: "mailto:dnyandip40@gmail.com",
    phone: "tel:+917558385525",
  },
  highlights: [
    { label: "IMCA Graduate", value: "8.94 / 10 CGPA" },
    { label: "MERN Stack", value: "MongoDB, Express, React, Node" },
    { label: "BI & Excel", value: "Power BI, Tableau & Excel" },
    { label: "Yes Infotech", value: "AI & ML Trainee" },
  ]
};

export const verifiedSkills = [
  // Featured initial row (showcases both MERN Stack & Data Analytics)
  { id: 'ms1', name: 'React.js', category: 'mern', level: 'Hands-On', icon: 'Atom', featured: true },
  { id: 'ms2', name: 'Node.js', category: 'mern', level: 'Hands-On', icon: 'Server', featured: true },
  { id: 'db4', name: 'MongoDB', category: 'databases', level: 'Hands-On', icon: 'Database', featured: true },
  { id: 'da6', name: 'Power BI', category: 'data-analysis', level: 'Hands-On', icon: 'BarChart3', featured: true },
  { id: 'db1', name: 'SQL', category: 'databases', level: 'Hands-On', icon: 'Database', featured: true },
  { id: 'da1', name: 'Data Cleaning', category: 'data-analysis', level: 'Hands-On', icon: 'Filter', featured: true },

  // 1. MERN Stack Development (Frontend & Backend)
  { id: 'ms3', name: 'Express.js', category: 'mern', level: 'Hands-On', icon: 'Cpu', featured: true },
  { id: 'ms4', name: 'JavaScript (ES6+)', category: 'mern', level: 'Hands-On', icon: 'Code', featured: true },
  { id: 'ms5', name: 'TypeScript', category: 'mern', level: 'Applied', icon: 'FileCode', featured: true },
  { id: 'ms6', name: 'HTML5 & CSS3', category: 'mern', level: 'Hands-On', icon: 'Layout', featured: true },
  { id: 'ms7', name: 'Tailwind CSS', category: 'mern', level: 'Hands-On', icon: 'Palette', featured: true },
  { id: 'ms8', name: 'REST APIs', category: 'mern', level: 'Hands-On', icon: 'Network', featured: true },
  { id: 'ms9', name: 'JWT Authentication', category: 'mern', level: 'Applied', icon: 'ShieldCheck', featured: true },

  // 2. Data Analysis and Visualization (Existing preserved)
  { id: 'da2', name: 'Data Preparation', category: 'data-analysis', level: 'Hands-On', icon: 'Layers', featured: true },
  { id: 'da3', name: 'KPI Reporting', category: 'data-analysis', level: 'Hands-On', icon: 'TrendingUp', featured: true },
  { id: 'da4', name: 'Trend Analysis', category: 'data-analysis', level: 'Hands-On', icon: 'Activity', featured: true },
  { id: 'da5', name: 'Dashboard Design', category: 'data-analysis', level: 'Hands-On', icon: 'Layout', featured: true },
  { id: 'da7', name: 'Tableau', category: 'data-analysis', level: 'Workshop', icon: 'PieChart', featured: true },

  // 3. MS Excel (Existing preserved)
  { id: 'ex1', name: 'Pivot Tables', category: 'ms-excel', level: 'Hands-On', icon: 'Table', featured: true },
  { id: 'ex2', name: 'Pivot Charts', category: 'ms-excel', level: 'Hands-On', icon: 'BarChart2', featured: true },
  { id: 'ex3', name: 'Slicers', category: 'ms-excel', level: 'Hands-On', icon: 'SlidersHorizontal', featured: true },
  { id: 'ex4', name: 'Map Charts', category: 'ms-excel', level: 'Hands-On', icon: 'MapPin', featured: true },
  { id: 'ex5', name: 'Dashboards', category: 'ms-excel', level: 'Hands-On', icon: 'Layout', featured: true },
  { id: 'ex6', name: 'VLOOKUP', category: 'ms-excel', level: 'Hands-On', icon: 'Search', featured: true },
  { id: 'ex7', name: 'HLOOKUP', category: 'ms-excel', level: 'Hands-On', icon: 'Search', featured: true },
  { id: 'ex8', name: 'XLOOKUP', category: 'ms-excel', level: 'Hands-On', icon: 'Search', featured: true },

  // 4. Databases and Querying (SQL, MySQL, PostgreSQL, MongoDB)
  { id: 'db2', name: 'MySQL', category: 'databases', level: 'Hands-On', icon: 'Database', featured: true },
  { id: 'db3', name: 'PostgreSQL', category: 'databases', level: 'Hands-On', icon: 'Database', featured: true },

  // 5. Programming
  { id: 'pr1', name: 'Python (Basic)', category: 'programming', level: 'Basic', icon: 'Terminal', featured: true },
  { id: 'pr2', name: 'C Programming', category: 'programming', level: 'Certified (A+)', icon: 'Terminal', featured: true },
  { id: 'pr3', name: 'C++ Programming', category: 'programming', level: 'Certified (A+)', icon: 'Code2', featured: true },

  // 6. Data Science and AI (Existing preserved)
  { id: 'ai1', name: 'Machine Learning (Basics)', category: 'data-science-ai', level: 'Learning', icon: 'Brain', featured: true },
  { id: 'ai2', name: 'Generative AI', category: 'data-science-ai', level: 'Learning', icon: 'Sparkles', featured: true },
  { id: 'ai3', name: 'Pandas', category: 'data-science-ai', level: 'In Training', icon: 'Table', featured: true },
  { id: 'ai4', name: 'NumPy', category: 'data-science-ai', level: 'In Training', icon: 'Cpu', featured: true },
  { id: 'ai5', name: 'Matplotlib', category: 'data-science-ai', level: 'In Training', icon: 'LineChart', featured: true },
  { id: 'ai6', name: 'Scikit-learn', category: 'data-science-ai', level: 'In Training', icon: 'Bot', featured: true },

  // 7. Tools (Existing preserved + Postman & npm)
  { id: 'tl1', name: 'Git', category: 'tools', level: 'Tooling', icon: 'GitBranch', featured: true },
  { id: 'tl2', name: 'GitHub', category: 'tools', level: 'Tooling', icon: 'Github', featured: true },
  { id: 'tl3', name: 'Jupyter Notebook', category: 'tools', level: 'Tooling', icon: 'BookOpen', featured: true },
  { id: 'tl4', name: 'VS Code', category: 'tools', level: 'Tooling', icon: 'Code2', featured: true },
  { id: 'tl5', name: 'Postman', category: 'tools', level: 'Tooling', icon: 'Send', featured: true },
  { id: 'tl6', name: 'npm', category: 'tools', level: 'Tooling', icon: 'Package', featured: true },
];

export const skillCategories = [
  { id: 'all', label: 'All Skills' },
  { id: 'mern', label: 'MERN Stack' },
  { id: 'data-analysis', label: 'Data Analysis & Visualization' },
  { id: 'ms-excel', label: 'MS Excel' },
  { id: 'databases', label: 'Databases & Querying' },
  { id: 'programming', label: 'Programming' },
  { id: 'data-science-ai', label: 'Data Science & AI' },
  { id: 'tools', label: 'Tools' },
];

export const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'web-dev', label: 'Software & Web Development' },
];

export const businessIntelligenceCategories = [
  {
    id: 'excel',
    label: 'Excel',
    description: 'Excel Dashboards, Sales Analysis, Pivot Tables & Pivot Charts, Lookup Functions, and Excel Data Analysis.',
    icon: 'Table',
  },
  {
    id: 'power-bi',
    label: 'Power BI',
    description: 'Interactive Dashboards, Sales Analytics, DAX Measures, KPI Cards, and Data Visualization.',
    icon: 'BarChart3',
  },
  {
    id: 'sql',
    label: 'SQL',
    description: 'MySQL Projects, SQL Queries, Joins and Subqueries, Database Analysis, and SQL Case Studies.',
    icon: 'Database',
  },
  {
    id: 'python-eda',
    label: 'Python Libraries & EDA',
    description: 'Pandas, NumPy, Matplotlib, Seaborn, and Exploratory Data Analysis.',
    icon: 'Terminal',
  },
  {
    id: 'ai-ml',
    label: 'AI / ML',
    description: 'Machine Learning Projects, Predictive Analytics, AI-Based Projects, and Model Development.',
    icon: 'Brain',
  },
];

// Verified Projects from Dnyandip's Resumes & Portfolio Assets
export const verifiedProjects = [
  {
    id: 'proj-swiggy-sales-excel-dashboard',
    slug: 'swiggy-sales-analysis-excel-dashboard',
    title: 'Swiggy Sales Analysis Dashboard',
    subtitle: 'Interactive Excel Dashboard using Pivot Tables, Pivot Charts & Slicers',
    category: 'data-analytics',
    biCategory: 'excel',
    projectType: 'MS EXCEL DASHBOARD',
    primaryTool: 'MS EXCEL',
    caseStudyLabel: 'Food Delivery Intelligence',
    previewTagLeft: '197,430 Records • 28 Indian States',
    previewTagRight: '7 Pivot Tables',
    architectureHeading: 'Excel Architecture & Modeling',
    isExcelProject: true,
    description: 'Interactive executive food-delivery sales dashboard analyzing 197,430 transactions across 28 Indian states, featuring 5 core KPIs, 7 Pivot Tables, and dynamic cross-filtering Slicers in Microsoft Excel.',
    longDescription: 'Analysed 197,430 food-delivery records from 993 restaurants across 28 Indian states and cities (January 2025 to August 2025) and cleaned the data in Microsoft Excel. Built an interactive one-page Excel dashboard featuring 7 Pivot Tables, Pivot Charts, a Map Chart, KPI cards, and interactive Slicers (Month, Restaurant, Category).',
    problemStatement: 'Food-delivery operations generate high-volume multi-dimensional transaction records across dozens of regional markets. Without centralized business intelligence, stakeholders face difficulty tracking revenue momentum across 28 states, isolating Veg vs Non-Veg consumer buying habits, pinpointing brand leadership among 993 restaurant partners, and analyzing temporal demand patterns (monthly run-rates, weekly distributions, and day-of-week surges). This project addresses these requirements by transforming 197,430 unorganized transaction rows into an executive decision model.',
    businessObjective: 'Track overall sales performance with clear KPIs, identify top-performing states and cities, uncover temporal sales cycles across months/weeks/days, compare Veg vs Non-Veg sales, benchmark leading restaurants and categories, and provide dynamic cross-filtering via Excel slicers.',
    datasetDescription: {
      records: '197,430 Records',
      columns: '13 Attributes',
      scope: '28 Indian States & Cities',
      restaurants: '993 Restaurants',
      timeframe: 'January 2025 – August 2025',
      fields: ['State', 'City', 'Order Date', 'Restaurant Name', 'Category', 'Dish', 'Food Type (Veg / Non-Veg)', 'Price', 'Rating', 'Rating Count']
    },
    techStack: ['MS Excel', 'Pivot Tables', 'Pivot Charts', 'Slicers', 'Filled Map Chart', 'Excel Tables'],
    excelFeatures: [
      'Excel Tables for structured raw data management',
      '7 dynamic Pivot Tables summarising multi-dimensional metrics',
      'Pivot Charts (Line, Column, Bar, and Doughnut visualisations)',
      'Map Chart (Filled Map) for state-wise sales distribution',
      'Interactive Slicers connected across pivot caches (Month, Restaurant, Category)',
      'Navigation buttons with Shapes, Icons & Hyperlinks (Dashboard, Analysis, Data)',
      'Clean, gridline-free executive layout with a consistent colour theme'
    ],
    chartsAndVisualizations: [
      { name: 'Monthly Sales Trend', type: 'Line Chart', description: 'Tracks revenue velocity from Jan peak (₹6.83 M) to Aug across the ₹6.3 M – ₹6.8 M operational range.' },
      { name: 'Weekly Sales Trend', type: 'Column Chart', description: 'Visualises longitudinal sales distributions across 36 weeks of operational data.' },
      { name: 'Daily Sales Trend', type: 'Column Chart', description: 'Compares demand by day of week (Saturday peak ₹7.78 M vs Tuesday lowest ₹7.36 M).' },
      { name: 'Sales by Food Type', type: 'Doughnut Chart', description: 'Reveals dietary demand split: Veg dominates with 67.4% (₹35.72 M) vs Non-Veg 32.6% (₹17.30 M).' },
      { name: 'Top 5 Cities by Sales', type: 'Horizontal Bar Chart', description: 'Highlights top revenue cities led by Bengaluru (₹5.46 M), Lucknow, Hyderabad, Mumbai, and New Delhi.' },
      { name: 'Sales by State', type: 'Filled Map Chart', description: 'Geographic heatmap illustrating regional revenue intensity across 28 Indian states.' }
    ],
    interactiveFeatures: [
      'Interactive Month Slicers (Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep)',
      'Category Slicers (Desi Ghee, Chinese, Pasta, Roll, Sides, etc.)',
      'Restaurant Name Slicers with multi-select capability across 993 partners',
      'Sheet Navigation buttons to jump seamlessly between Dashboard, Analysis, and Data sheets'
    ],
    keyInsights: [
      'Total sales reached ₹53.01 M (₹53,012.5 K) from 197,430 orders with an average order value of ₹268.51.',
      'Bengaluru (Karnataka) is the top-performing city and state with ₹5.46 M (10.3% of total national sales).',
      'The top 5 cities (Bengaluru, Lucknow, Hyderabad, Mumbai, New Delhi) together drive approximately 33% of total revenue.',
      'Veg items drive 67.4% of total sales (₹35.72 M), while Non-Veg contributes 32.6% (₹17.30 M).',
      'KFC leads all individual restaurants with ₹4.25 M (8.0%), followed by McDonald’s (₹3.34 M) and Pizza Hut (₹2.13 M).',
      'Monthly sales remain stable at ₹6.3 M – ₹6.8 M; January peaked highest (₹6.83 M) and February lowest (₹6.27 M).',
      'Saturday is the strongest revenue day (₹7.78 M), while Tuesday is the lowest (₹7.36 M).',
      'High customer satisfaction reflected in an average rating of 4.34 across 5,591,574 verified customer ratings.'
    ],
    workbookArchitecture: [
      { sheet: 'Swiggy Data', description: 'Raw dataset containing 197,430 rows and 13 columns' },
      { sheet: 'Detail1', description: 'Supporting detail calculation and lookup table' },
      { sheet: 'Analysis', description: 'Data summarization housing 7 Pivot Tables and Pivot Charts' },
      { sheet: 'Dasboard', description: 'Final interactive executive presentation dashboard' }
    ],
    skillsDemonstrated: [
      'Data cleaning and data preparation in Excel',
      'Pivot Tables and Pivot Charts modeling',
      'Dashboard design and data visualisation',
      'KPI creation and business metrics definition',
      'Slicers and interactive filtering architecture',
      'Trend analysis (monthly, weekly, daily)',
      'Geographic analysis with Map Charts',
      'Data storytelling and insight generation',
      'Professional project documentation'
    ],
    metrics: [
      { label: 'Total Sales', value: '₹53.01 M' },
      { label: 'Total Orders', value: '197.43 K' },
      { label: 'Avg Order Value', value: '₹268.51' },
      { label: 'Avg Rating', value: '4.34 ⭐' },
      { label: 'Total Ratings', value: '5.59 M' },
      { label: 'Restaurants', value: '993 Brands' }
    ],
    image: '/images/swiggy-excel-dashboard.png',
    featured: false,
    githubUrl: 'https://github.com/dnehete03/Data_Analytics_Project_portfolio/tree/2ef643ce8de36d2c8b35bf920804540c392ca4/Dashboard-01',
    liveUrl: '',
    excelFileReady: false,
    order: 1,
  },
  {
    id: 'proj-mobile-sales-powerbi-dashboard',
    slug: 'mobile-sales-analysis-powerbi-dashboard',
    title: 'Mobile Sales Analysis Dashboard',
    subtitle: 'Interactive Power BI & DAX Sales Analytics Dashboard',
    category: 'data-analytics',
    biCategory: 'power-bi',
    projectType: 'POWER BI DASHBOARD',
    primaryTool: 'POWER BI',
    caseStudyLabel: 'Mobile Sales Intelligence',
    previewTagLeft: 'Brand, Model, City & Payment Analysis',
    previewTagRight: '4 DAX KPIs • 5 Slicers',
    architectureHeading: 'Power BI & DAX Architecture',
    isExcelProject: false,
    description: 'Built an interactive Power BI dashboard analysing mobile phone sales by brand, model, city, payment method and date with DAX-based KPI cards, 6 visuals, and 5 interactive slicers.',
    longDescription: 'Built an interactive Power BI dashboard analysing mobile phone sales across brand, model, city, payment method, and date. Created KPI cards for Total Sales, Total Quantity, Transactions, and Average Sales, designed multi-visual reporting including a Map Chart, Line Chart, Bar Chart, Pie Chart, Funnel Chart, and brand-wise summary table, and added interactive slicers for Month, Brand, Mobile Model, Payment Method, and Customer Name.',
    businessObjective: 'Deliver interactive business intelligence on mobile phone sales performance by brand, model, city, payment method, and time period using DAX-based KPIs and synchronized Power BI slicers.',
    techStack: ['Power BI', 'DAX', 'KPI Cards', 'Map Chart', 'Interactive Slicers', 'Data Visualization'],
    excelFeatures: [
      'DAX-based KPI cards for Total Sales, Total Quantity, Transactions, and Average Sales',
      'Multi-dimensional sales analysis by brand, model, city, payment method, and date',
      '6 visualisations including Map, Line, Bar, Pie, Funnel charts, and brand-wise summary table',
      '5 interactive slicers (Month, Brand, Mobile Model, Payment Method, Customer Name)'
    ],
    chartsAndVisualizations: [
      { name: 'City-Wise Sales', type: 'Map Chart', description: 'Analyses city-wise mobile phone sales distribution geographically.' },
      { name: 'Daily & Monthly Trend', type: 'Line Chart', description: 'Tracks mobile phone sales trends across daily and monthly timelines.' },
      { name: 'Sales by Mobile Model', type: 'Bar Chart', description: 'Compares sales performance across individual mobile phone models.' },
      { name: 'Payment Methods', type: 'Pie Chart', description: 'Breaks down sales distribution across customer payment methods.' },
      { name: 'Customer Ratings', type: 'Funnel Chart', description: 'Visualises customer ratings across mobile sales transactions.' },
      { name: 'Brand-Wise Summary', type: 'Summary Table', description: 'Summarises key mobile sales performance metrics grouped by brand.' }
    ],
    interactiveFeatures: [
      'Month Slicer for period-based filtering',
      'Brand Slicer to isolate manufacturer performance',
      'Mobile Model Slicer for model-level filtering',
      'Payment Method Slicer to filter payment preferences',
      'Customer Name Slicer for customer-level lookup'
    ],
    skillsDemonstrated: [
      'Power BI interactive dashboard design',
      'DAX KPI measure creation',
      'Multi-visual data storytelling',
      'Cross-filtering with synchronized slicers',
      'Sales trend and geographic distribution analysis'
    ],
    metrics: [
      { label: 'Total Sales', value: '69M' },
      { label: 'Total Quantity', value: '2K' },
      { label: 'Transactions', value: '324' },
      { label: 'Mobile Brands', value: '5' }
    ],
    image: '/images/mobile-sales-dashboard.jpg',
    featured: false,
    githubUrl: 'https://github.com/dnehete03/Data_Analytics_Project_portfolio/tree/4f0d33819f1ebe3aa47a70c758d70c5f0cb763c3/PowerBi-Dashboard_01%20Mobile%20Sales%20Analysis%20Dashboard',
    liveUrl: '',
    order: 2,
  },
  {
    id: 'proj-sales-orders-analytics-powerbi',
    slug: 'sales-orders-analytics-powerbi-dashboard',
    title: 'CodeCraft Sales Analytics',
    subtitle: 'CodeCraft Projects Sales Analytics • Interactive Microsoft Power BI Report',
    category: 'data-analytics',
    biCategory: 'power-bi',
    projectType: 'POWER BI DASHBOARD',
    primaryTool: 'POWER BI',
    caseStudyLabel: 'CodeCraft Sales Analytics',
    architectureHeading: 'Dashboard Features & Interactive Design',
    isExcelProject: false,
    description: 'Interactive Microsoft Power BI dashboard built for CodeCraft Projects Sales Analytics, tracking Total Sales (2663K), Total Orders (2K), Total Students (856), and Average Rating (4.42) with category, technology, order status, and recent order breakdowns.',
    longDescription: 'Built the CodeCraft Projects Sales Analytics report in Microsoft Power BI to monitor academic project sales, student order volume, category revenue distribution, and technology-wise demand. The dashboard surfaces top-level KPI cards alongside monthly revenue trends, category and project-level sales comparisons, order fulfillment status breakdowns, technology performance columns, and an order-level detail table with Year, Category, and Payment Method slicers.',
    businessObjective: 'Provide clear visibility into CodeCraft Projects sales performance, category and technology demand, order completion statuses, and student purchasing activity through interactive Power BI filtering.',
    techStack: ['Power BI', 'Data Visualization', 'KPI Cards', 'Interactive Slicers'],
    excelFeatures: [
      '4 top-level KPI cards tracking Total Sales (2663K), Total Orders (2K), Total Students (856), and Average Rating (4.42)',
      'Left-panel interactive slicers for Year (2025, 2026), Category, and Payment Method (Wallet, UPI, Net Banking)',
      'Built-in Clear all slicers reset button and information toggle for streamlined exploration',
      'Order-level Recent Orders Details table showing Order ID, Order Date, Student Name, Project Name, Category, Technology, Order Status, and Payment Method'
    ],
    chartsAndVisualizations: [
      { name: 'Monthly Sales Trend', type: 'Area Chart', description: 'Tracks Total Sales across Year-Month timelines to highlight monthly revenue trajectory.' },
      { name: 'Sales by Category', type: 'Donut Chart', description: 'Breaks down Total Sales by domain, led by Web Development (984K, 36.94%) and AI & Machine Learning (529K, 19.87%).' },
      { name: 'Total Sales by Project_Name', type: 'Horizontal Bar Chart', description: 'Ranks top-selling projects including Cyber Threat Detection System, AI Medical Image Classifier, and Cloud File Storage Platform.' },
      { name: 'Total Orders by Order_Status', type: 'Pie Chart', description: 'Visualises order outcome proportions across Completed (80.25%), Failed (10.72%), Pending (5.83%), and Refunded (3.2%).' },
      { name: 'Total Sales by Technology', type: 'Column Chart', description: 'Compares revenue across technology stacks led by React/Node.js/MongoDB alongside Solidity, PostgreSQL, Stripe, and Power BI/Excel/SQL.' },
      { name: 'Recent Orders Details', type: 'Detail Table', description: 'Displays transaction-level student order records with project, category, technology, status, and payment method.' }
    ],
    interactiveFeatures: [
      'Year slicer (2025 and 2026 selection)',
      'Category multi-select slicer (AI & Machine Learning, Blockchain & Web3, Cloud & DevOps, Cybersecurity, etc.)',
      'Payment Method slicer (Wallet, UPI, Net Banking, etc.)',
      'Clear all slicers button to reset active report filters in one click'
    ],
    keyInsights: [
      'Total Sales reached 2663K across 2K orders and 856 students, maintaining an Average Rating of 4.42 (2026 view shown).',
      'Web Development (984K, 36.94%) and AI & Machine Learning (529K, 19.87%) represent the two largest revenue categories.',
      'Completed orders account for 80.25% (2K) of all tracked orders, compared to 10.72% Failed, 5.83% Pending, and 3.2% Refunded.',
      'Full-stack React, Node.js, and MongoDB builds lead technology-wise revenue across all listed tech stacks.'
    ],
    skillsDemonstrated: [
      'Microsoft Power BI dashboard design',
      'Data visualization and visual hierarchy',
      'KPI card and multi-chart reporting',
      'Interactive slicing and cross-filtering'
    ],
    metrics: [
      { label: 'Total Sales', value: '2663K' },
      { label: 'Total Orders', value: '2K' },
      { label: 'Total Students', value: '856' },
      { label: 'Average Rating', value: '4.42' }
    ],
    image: '/images/codecraft-sales-powerbi-dashboard.png',
    featured: false,
    githubUrl: 'https://github.com/dnehete03/Data_Analytics_Project_portfolio/tree/2e7eea6b9e83ec94d7e697832adf3c1c54cba7f7/PowerBI%20_Dashboard_2%20CODECRAFT%20PROJECTS%20%E2%80%93%20SALES%20ANALYTICS',
    liveUrl: '',
    pbixUrl: '',
    order: 6,
  },
  {
    id: 'proj-codecraft-marketplace',
    slug: 'codecraft-projects-academic-marketplace',
    title: 'CodeCraft Projects – Academic Project Marketplace',
    subtitle: 'Full-Stack MERN Marketplace with JWT Auth, Role-Based Access & AI Recommendations',
    category: 'web-dev',
    projectType: 'MERN Stack / Full Stack',
    description: 'Full-stack academic project marketplace built with MongoDB, Express.js, React.js, Node.js, and TypeScript featuring Student/Admin JWT auth, purchases, wishlist, orders, ZIP downloads, and AI-based recommendations.',
    longDescription: 'Developed a full-stack academic project marketplace using MongoDB, Express.js, React.js, Node.js, and TypeScript. Implemented Student and Admin authentication using JWT, role-based access control, and project management workflows. Integrated project purchases, wishlist, order tracking, ZIP downloads, AI-based recommendations, and REST APIs deployed across Vercel, Render, and MongoDB Atlas.',
    businessObjective: 'Provide a centralized, role-gated academic project marketplace where students can discover, wishlist, purchase, and download verified project ZIP archives with AI-guided recommendations while administrators manage listings and orders.',
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'TypeScript', 'JWT', 'REST API'],
    frontendTech: ['React.js', 'TypeScript', 'Responsive Marketplace UI'],
    backendTech: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication & RBAC'],
    databaseTech: ['MongoDB', 'MongoDB Atlas'],
    securityFeatures: [
      'Student and Admin JWT-based authentication',
      'Role-based access control for Student vs Admin operations'
    ],
    keyFeatures: [
      'Full-stack academic project marketplace engineered with the MERN stack and TypeScript',
      'Student/Admin JWT authentication, role-based access control, and project management',
      'Integrated project purchases, wishlist management, order tracking, and ZIP downloads',
      'AI-based project recommendations to help students discover relevant work',
      'REST APIs built with Express.js & Node.js and deployed on Vercel, Render, and MongoDB Atlas'
    ],
    metrics: [
      { label: 'Architecture', value: 'MERN + TS' },
      { label: 'Auth & Security', value: 'JWT RBAC' },
      { label: 'Deployment', value: 'Vercel & Render' },
      { label: 'Database', value: 'MongoDB Atlas' }
    ],
    skillsDemonstrated: [
      'Full-stack MERN development (MongoDB, Express.js, React.js, Node.js)',
      'TypeScript integration in web applications',
      'JWT authentication and role-based access control',
      'REST API design and cloud deployment (Vercel, Render, MongoDB Atlas)'
    ],
    githubUrl: 'https://github.com/dnehete03/CodeCraftProjects.git',
    liveUrl: '',
    image: '/images/codecraft-marketplace.jpg',
    featured: true,
    order: 3,
  },
  {
    id: 'proj-3pl-control-tower',
    slug: '3pl-supply-chain-control-tower',
    title: '3PL Supply Chain Control Tower',
    subtitle: 'Frontend Developer • React.js, TypeScript, FastAPI, PostgreSQL & RAG Chatbot',
    category: 'web-dev',
    projectType: 'Frontend / Full Stack & AI Integration',
    description: 'Responsive supply chain control tower dashboards built with React.js and TypeScript, integrating REST APIs (FastAPI & PostgreSQL) for real-time order fulfillment, revenue recovery, 9+ user roles, and an AI RAG chatbot.',
    longDescription: 'Developed responsive dashboards and interactive UI components for a 3PL Supply Chain Control Tower using React.js and TypeScript. Integrated backend REST APIs built with FastAPI and PostgreSQL to display real-time order fulfillment and revenue recovery data, implemented role-based UI access for 9+ specialized user roles, and integrated an AI-powered RAG chatbot interface (LLM & ChromaDB) for operational queries.',
    businessObjective: 'Provide real-time operational visibility into 3PL order fulfillment and revenue recovery metrics across 9+ specialized user roles with an interactive RAG chatbot for operational queries.',
    techStack: ['React.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'LLM', 'ChromaDB', 'REST APIs'],
    frontendTech: ['React.js', 'TypeScript', 'Responsive Dashboard Components'],
    backendTech: ['FastAPI', 'REST APIs'],
    databaseTech: ['PostgreSQL', 'ChromaDB (Vector Store)'],
    keyFeatures: [
      'Developed responsive dashboards and interactive UI components using React.js and TypeScript',
      'Integrated REST APIs to display real-time order fulfillment and revenue recovery data',
      'Implemented role-based UI access supporting 9+ specialized user roles',
      'Integrated an AI-powered RAG chatbot interface (LLM & ChromaDB) for operational queries'
    ],
    metrics: [
      { label: 'Frontend', value: 'React + TS' },
      { label: 'Role Access', value: '9+ User Roles' },
      { label: 'Backend / DB', value: 'FastAPI + Postgres' },
      { label: 'AI Feature', value: 'RAG Chatbot' }
    ],
    skillsDemonstrated: [
      'Frontend dashboard engineering with React.js and TypeScript',
      'REST API integration for real-time operational metrics',
      'Multi-role UI access control design (9+ roles)',
      'Integrating AI-powered RAG chatbot interfaces'
    ],
    githubUrl: 'https://github.com/dnehete03/dnehete03-3PL-Supply-Chain-Control-Towe.git',
    liveUrl: '',
    image: '/images/3pl-control-tower.jpg',
    featured: true,
    order: 4,
  },
  {
    id: 'proj-ecommerce-bookstore',
    slug: 'ecommerce-bookstore-website',
    title: 'E-Commerce Bookstore Platform',
    subtitle: 'Full Stack Online Bookstore with Role-Based Authentication & Admin Management',
    category: 'web-dev',
    projectType: 'Full Stack Development',
    description: 'Dynamic e-commerce bookstore web application with customer shopping flows, persistent wishlist & cart, multi-option checkout, and a role-gated administrative management suite built with PHP and MySQL.',
    longDescription: 'Engineered a monolithic full-stack e-commerce bookstore platform designed to deliver an end-to-end online book purchasing experience. Features dual role-based access control (Customer and Administrator), dynamic product catalog search and filtering, persistent wishlist and shopping cart management, multi-step checkout with multiple payment method selections, customer order history tracking, and an extensive admin management portal for product catalog CRUD, order lifecycle handling, user accounts, and customer feedback management.',
    problemStatement: 'Independent book retailers and literature platforms require an organized digital storefront that bridges customer purchasing with backend store inventory and order fulfillment. Without a cohesive system, tracking order payments, managing multi-tier book categories, handling customer wishlists, and administrating user permissions across customers and administrators becomes fragmented. This project provides a centralized, secure web-based solution using PHP and relational MySQL storage.',
    businessObjective: 'Provide a seamless, responsive digital storefront for browsing, searching, and purchasing curated books online, while providing store administrators with an intuitive dashboard for catalog management, sales monitoring, and order fulfillment.',
    techStack: ['PHP 8.x', 'MySQL', 'JavaScript (ES6)', 'HTML5', 'CSS3', 'Font Awesome 6.0', 'Apache (WAMP/XAMPP)', 'phpMyAdmin'],
    frontendTech: ['HTML5', 'CSS3 (Custom Responsive Styling)', 'JavaScript (ES6 DOM Manipulation)', 'Font Awesome 6.0 Iconography'],
    backendTech: ['PHP 8.x', 'Session-Based Authentication ($_SESSION)', 'Server-Side Input Sanitization (filter_var, mysqli_real_escape_string)', 'File Upload Handling'],
    databaseTech: ['MySQL / MariaDB', 'Relational Schema with 6 Tables (users, products, cart, wishlist, orders, message)'],
    securityFeatures: [
      'Role-based access control with session authorization (user_type: admin vs user)',
      'Server-side input filtering and sanitization using filter_var(FILTER_SANITIZE_STRING)',
      'SQL injection mitigation through mysqli_real_escape_string parameterization',
      'Encrypted password storage using MD5 cryptographic hashing',
      'Protected admin portal endpoints with session redirection guard checks'
    ],
    keyFeatures: [
      'Dual Role Authentication & Session Management (Customer & Administrator)',
      'Interactive Book Catalog with live keyword search and quick-view modals',
      'Personalized Wishlist and dynamic Shopping Cart with live subtotal calculation',
      'Multi-Option Checkout supporting Cash on Delivery, Credit Card, PayTM, and PayPal',
      'Customer Order History tracking with real-time payment status lifecycle',
      'Admin Metric Dashboard: Pending Payments, Completed Revenue, Total Orders, and Accounts',
      'Full Product Catalog CRUD with dynamic book cover image upload handling',
      'Admin Order Fulfillment Center with payment status toggle (pending / completed)',
      'User Account Administration and Customer Feedback Inquiry Management'
    ],
    metrics: [
      { label: 'Architecture', value: 'Full Stack (PHP/MySQL)' },
      { label: 'User Roles', value: 'Customer & Admin' },
      { label: 'Database', value: '6 Relational Tables' },
      { label: 'Payment Modes', value: '4 Checkout Options' },
      { label: 'Catalog Flow', value: 'Search, Cart & Orders' },
      { label: 'UI Layout', value: '100% Responsive' }
    ],
    skillsDemonstrated: [
      'Full-stack web application development with PHP and MySQL',
      'Relational database design, indexing, and SQL queries (CRUD)',
      'Session-based authentication and role-based access control (RBAC)',
      'E-commerce shopping cart, wishlist, and multi-step checkout workflow',
      'Server-side input validation, sanitization, and security best practices',
      'Dynamic file upload processing and image management',
      'Administrative dashboard engineering with operational metrics',
      'Responsive web design with vanilla CSS3 and modern JavaScript'
    ],
    githubUrl: 'https://github.com/dnehete03/BooksStore-Management-System.git',
    liveUrl: '',
    image: '/images/bookstore-ecommerce.jpg',
    featured: true,
    order: 5,
  }
];

// Verified Training & Internship from Resumes
export const verifiedExperience = [
  {
    organization: "Yes Infotech, Pune",
    position: "Data Science with AI and ML Trainee",
    location: "Pune, Maharashtra, India",
    type: "Internship / Training",
    startDate: "2026",
    endDate: "Present (6 months)",
    current: false,
    description: "Data Science with AI and ML training program focused on Python data analysis, SQL querying, visualization dashboards, and machine learning fundamentals.",
    responsibilities: [
      "Learning data analysis and data cleaning with Python (Pandas, NumPy, Matplotlib).",
      "Practising SQL queries and building dashboards for data visualization.",
      "Studying machine learning basics, including regression, classification and model evaluation using Scikit-learn.",
      "Working on hands-on projects and exercises based on real datasets."
    ],
    technologies: ["Python (Basic)", "Pandas", "NumPy", "Matplotlib", "SQL", "Dashboards", "Scikit-learn", "Machine Learning (Basics)"],
    order: 1,
  },
  {
    organization: "DigitalSpring, Pune",
    position: "Gen AI & Frontend Intern",
    location: "Pune, Maharashtra, India",
    type: "Internship",
    startDate: "Jan 2026",
    endDate: "Jun 2026",
    current: false,
    description: "Frontend and Generative AI development internship building responsive React.js web applications integrated with backend APIs.",
    responsibilities: [
      "Worked on Generative AI based applications using React and Vite.",
      "Developed responsive and user-friendly web applications using React.js, JavaScript, HTML, & CSS.",
      "Integrated frontend with backend APIs and optimized application performance."
    ],
    technologies: ["React.js", "Vite", "JavaScript (ES6+)", "HTML5", "CSS3", "REST APIs", "Generative AI"],
    order: 2,
  }
];

// Verified Education from Resume
export const verifiedEducation = [
  {
    institution: "Institute of Management and Research, Jalgaon",
    degree: "Master of Computer Application (IMCA)",
    fieldOfStudy: "",
    location: "Jalgaon, Maharashtra, India",
    startDate: "2026",
    endDate: "2026",
    current: false,
    grade: "CGPA: 8.94/10",
    description: "Integrated Master of Computer Application graduate with strong academic foundation in databases, web engineering, programming, and analytical problem-solving.",
    order: 1,
  },
  {
    institution: "Dhanaji Nana Mahavidyalaya, Khiroda, Jalgaon",
    degree: "HSC (Science)",
    fieldOfStudy: "",
    location: "Khiroda, Jalgaon, Maharashtra",
    startDate: "2021",
    endDate: "2021",
    current: false,
    grade: "82.83%",
    description: "",
    order: 2,
  },
  {
    institution: "Dhanaji Nana Vidyalaya, Khiroda, Jalgaon",
    degree: "SSC",
    fieldOfStudy: "",
    location: "Khiroda, Jalgaon, Maharashtra",
    startDate: "2019",
    endDate: "2019",
    current: false,
    grade: "78.00%",
    description: "",
    order: 3,
  }
];

// Verified Certifications from Resume & Original Certificates
export const verifiedCertifications = [
  {
    title: "Power BI",
    issuer: "SkillCourse",
    issueDate: "January 13, 2025",
    image: "/certificates/power-bi-certificate.png",
    credentialUrl: "/certificates/power-bi-certificate.pdf",
    description: "Completed the 30-Days Power BI Micro Course and built a dashboard analysing academic performance across two departments over one year.",
    order: 1,
  },
  {
    title: "Data Visualization Mastery with Tableau",
    issuer: "GUVI | HCL",
    issueDate: "04 January, 2025",
    image: "/certificates/tableau-certificate.jpg",
    credentialUrl: "/certificates/tableau-certificate.jpg",
    description: "Completed the workshop on building interactive dashboards.",
    order: 3,
  },
  {
    title: "SQL",
    issuer: "SkillCourse",
    issueDate: "May 6, 2025",
    image: "/certificates/sql-certificate.png",
    credentialUrl: "/certificates/sql-certificate.pdf",
    description: "Completed the 30-Days SQL Micro Course and practical case studies in SQL, data cleaning, dashboards, and presentations.",
    order: 4,
  },
  {
    title: "Infosys Soft Skills Training Program",
    issuer: "Infosys BPM Ltd.",
    issueDate: "Jun 16 – Jul 2, 2025",
    image: "/certificates/infosys-soft-skills-certificate.jpg",
    credentialUrl: "/certificates/infosys-soft-skills-certificate.jpg",
    description: "Participated in the Soft Skills Training conducted by Infosys BPM Ltd. at KCES Institute of Management & Research.",
    order: 5,
  },
  {
    title: "C Programming Course",
    issuer: "Softaid Computers",
    issueDate: "Feb 24, 2022",
    image: "/certificates/c-programming-certificate.jpg",
    credentialUrl: "/certificates/c-programming-certificate.jpg",
    description: "Successfully completed the C-Programming course at Softaid Computers, Jalgaon (Dec 20, 2021 – Feb 24, 2022) with Grade A+.",
    order: 6,
  },
  {
    title: "C++ Programming Course",
    issuer: "Softaid Computers",
    issueDate: "May 9, 2022",
    image: "/certificates/cpp-programming-certificate.jpg",
    credentialUrl: "/certificates/cpp-programming-certificate.jpg",
    description: "Successfully completed the C++ course at Softaid Computers, Jalgaon (Mar 3, 2022 – May 9, 2022) with Grade A+.",
    order: 7,
  }
];

// Achievements (populated one by one from verified records & uploaded proofs)
export const verifiedAchievements = [
  {
    id: 'ach-it-festa-imr-software-exhibition',
    title: 'IT Festa – IMR Software Exhibition',
    recognition: 'Consolation Prize',
    issuer: '26th IT-FESTA • KCES IMR, Jalgaon',
    issueDate: 'Feb 28 – Mar 1, 2025',
    coverImage: '/certificates/covers/achievement-cover.jpg',
    image: '/achievements/it-festa-software-exhibition.jpg',
    proofUrl: '/achievements/it-festa-software-exhibition.jpg',
    description: 'Consolation Prize in Software Exhibition at the 26th IT-FESTA National Level Technical Symposium, KCES Institute of Management & Research, Jalgaon.',
    order: 1,
  },
  {
    id: 'ach-sih-2023-internal-hackathon',
    title: 'Internal Smart India Hackathon 2023',
    recognition: 'Hackathon Participation',
    issuer: 'KCES IMR, Jalgaon',
    issueDate: 'Oct 3 – 5, 2023',
    coverImage: '/achievements/covers/sih-2023-cover.jpg',
    image: '/achievements/sih-2023-participation.jpg',
    proofUrl: '/achievements/sih-2023-participation.jpg',
    description: 'Participated in the Internal Smart India Hackathon 2023 at KCES Institute of Management & Research, Jalgaon (3rd October – 5th October 2023).',
    order: 2,
  },
];
