export const navItems = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "competencies", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" }
];

export const profile = {
  name: "MD Rafatullah",
  cvName: "MD RAFATULLAH",
  title: "Finance | Data Analysis | Digital Marketing",
  cvTitle: "Finance | Excel, Power BI & Python | Data Analysis",
  subtitle: "Jagannath University, Dhaka · BBA in Finance",
  location: "Dhaka, Bangladesh",
  fullLocation: "Shyampur, Dhaka-1203, Bangladesh",
  cvLocation: "Shyampur, Dhaka-1203",
  email: "rafatullah.r.h@gmail.com",
  phone: "+880 1882222669",
  phoneHref: "+8801882222669",
  linkedin: "https://www.linkedin.com/in/mdrafatullah/",
  linkedinLabel: "linkedin.com/in/mdrafatullah",
  website: "https://mdrafatullah.vercel.app/",
  websiteLabel: "mdrafatullah.vercel.app",
  github: "https://github.com/MdRafatullah",
  githubLabel: "github.com/MdRafatullah",
  portrait: "rafatullah-portrait.jpg",
  cvPhoto: "rafatullah-cv-photo.jpg",
  cvPdf: "Md-Rafatullah-CV.pdf",
  heroHeadline: "I turn data into decisions and ideas into online results",
  heroIntro:
    "Hi, I’m Rafatullah. I turn data into decisions and ideas into online results. Final-year BBA Finance student, Power BI and Excel builder, and co-founder of an online handcrafted products brand.",
  careerObjective:
    "Final-year BBA Finance student at Jagannath University with skills in financial valuation (DCF, WACC, Monte Carlo simulation, ratio analysis) and data reporting tools like Advanced Excel, Power BI, SQL and Python (pandas, Plotly, Streamlit). Experienced in building real-world financial models and interactive dashboards, with strong teamwork and presentation skills gained through university club leadership. Seeking an internship where I can learn, contribute to financial analysis and reporting, and grow my career.",
  keyNumbers: [
    {
      value: "30,000+",
      label: "Records entered accurately into Excel"
    },
    {
      value: "3,000+",
      label: "Followers gained from one Facebook ad campaign"
    },
    {
      value: "10+",
      label: "Orders from a single sales ad campaign"
    },
    {
      value: "BDT 20,000+",
      label: "Income earned from product sales"
    },
    {
      value: "13",
      label: "Visuals in an interactive Power BI dashboard"
    },
    {
      value: "100,000",
      label: "Monte Carlo trials in a valuation study"
    },
    {
      value: "150+",
      label: "Students reached at a career summit I helped organize"
    },
    {
      value: "100+",
      label: "Attendees trained in presentation skills"
    }
  ],
  aboutParagraphs: [
    "I am a final-year BBA Finance student at Jagannath University, Dhaka. I enjoy working where business meets data and digital tools: building financial models, creating dashboards that make numbers easy to understand, and growing an online brand from nothing.",
    "My finance foundation covers valuation (DCF, WACC), risk analysis (Monte Carlo simulation) and ratio analysis. On the data side, I work with Advanced Excel, Power BI, SQL and basic Python. On the digital side, I have trained in digital marketing and AI-assisted content creation, and I apply it in real life by running my own online business page, including Facebook ad campaigns that brought real orders and followers.",
    "I have also worked part-time as a data entry specialist for a consulting firm, where accuracy and daily reporting were part of the job. Through the Jagannath University Career Club, I helped organize a career summit for 150+ students and trained 100+ attendees in presentation skills.",
    "I am looking for internship and entry-level opportunities in finance, accounts, data analysis, business analysis and digital marketing, where I can learn fast, work with accuracy and contribute from day one."
  ],
  whatIDo: [
    {
      area: "Financial analysis",
      detail: "Valuation models (DCF), sensitivity and risk analysis, ratio analysis and company benchmarking."
    },
    {
      area: "Data analysis and reporting",
      detail: "Excel analysis, Power BI dashboards, SQL queries and clear, decision-ready reports."
    },
    {
      area: "Digital marketing",
      detail: "Page setup and optimization, social media channels (Facebook, Instagram, TikTok, YouTube), Facebook ad campaigns and content creation."
    },
    {
      area: "Business operations",
      detail: "Online business setup, product sourcing, logistics support and accurate record keeping."
    },
    {
      area: "Communication",
      detail: "Presentations, public speaking, event coordination and report writing."
    }
  ],
  careerGoals:
    "I want to build my career where finance, data and digital work come together. In the short term, I am looking for an internship or entry-level role in finance and accounts, data and business analysis, or digital marketing. In the long term, I aim to become a business professional who uses data and technology to help organizations make better decisions."
};

export const projects = [
  {
    id: "robi-axiata-valuation",
    title: "Financial Valuation of Robi Axiata Ltd.",
    type: "Academic research",
    cvType: "Academic Research",
    year: "2026",
    company: "Robi Axiata Ltd. (DSE: ROBI)",
    liveLabel: "View Model",
    liveUrl: "https://drive.google.com/drive/folders/176ezG7WLjs-QCvRqtB5HnIRR8vdPXzL9?usp=drive_link",
    tools: ["Excel", "Crystal Ball", "DCF", "WACC / CAPM", "Monte Carlo simulation"],
    cvTools: ["Excel", "Crystal Ball", "DCF", "WACC/CAPM", "Monte Carlo Simulation"],
    summary:
      "A full valuation study of Robi Axiata Ltd. to estimate its intrinsic value and test how reliable that estimate is.",
    bulletPoints: [
      "Built a 2025–2030 discounted cash flow (DCF) model with a 7.70% WACC and 3% terminal growth.",
      "Estimated a value of Tk 43.87 per share, about 35% above the DSE market price of Tk 32.60.",
      "Ran a 100,000-trial Monte Carlo simulation and found that WACC drives about 84% of the variance in valuation.",
      "Supported the model with ratio analysis, Altman Z-score and benchmarking against Grameenphone."
    ],
    cvBullets: [
      "Built a 2025–2030 DCF model (7.70% WACC, 3% terminal growth) estimating a value of Tk 43.87 per share, about 35% above the DSE price of Tk 32.60.",
      "Ran a 100,000-trial Monte Carlo simulation and found WACC drives 84% of valuation variance; supported by ratio analysis, Altman Z-score and Grameenphone benchmarking."
    ],
    whatItShows: "Financial modeling, risk analysis, research and clear presentation of findings.",
    chart: {
      kind: "valuation",
      dcfPrice: 43.87,
      dsePrice: 32.6,
      upsideLabel: "+35% implied upside",
      wacc: "7.70%",
      terminalGrowth: "3%",
      trials: "100,000",
      waccVarianceShare: 84,
      horizon: "2025–2030"
    },
    details: {
      overview:
        "A full valuation study of Robi Axiata Ltd. to estimate its intrinsic value and test how reliable that estimate is.",
      methodology: [
        "Built a 2025–2030 discounted cash flow (DCF) model with a 7.70% WACC and 3% terminal growth.",
        "Ran a 100,000-trial Monte Carlo simulation in Crystal Ball to measure variance across assumptions.",
        "Supported the valuation with ratio analysis, Altman Z-score and benchmarking against Grameenphone."
      ],
      keyFindings: [
        "Estimated a value of Tk 43.87 per share, about 35% above the DSE market price of Tk 32.60.",
        "Found that WACC drives about 84% of the variance in valuation across 100,000 simulation trials."
      ]
    }
  },
  {
    id: "superstore-profit-analysis",
    title: "Superstore Profit Analysis (Python & Streamlit)",
    type: "Python & Streamlit project",
    cvType: "Python & Streamlit",
    year: "2026",
    company: "Sample – Superstore Retail Dataset",
    liveLabel: "Live App",
    liveUrl: "https://mdrafatullah-superstore-profit-analysis-app-t7ghoo.streamlit.app/",
    repoLabel: "GitHub",
    repoUrl: "https://github.com/MdRafatullah/superstore-profit-analysis",
    tools: ["Python", "pandas", "Plotly", "Matplotlib", "Streamlit"],
    cvTools: ["Python", "pandas", "Plotly", "Matplotlib", "Streamlit"],
    summary:
      "An end-to-end Python profit-leak analysis and public interactive Streamlit dashboard investigating 9,994 retail order lines ($2.30M sales, $286K profit) to uncover where revenue grows while profit disappears.",
    bulletPoints: [
      "Analyzed 9,994 order lines ($2.30M sales, $286K profit, 12.5% margin, 2014–2017) and found 1,393 orders discounted 30%+ generated –$135.4K in losses, with margins collapsing from +29.5% (0% discount) to –119.2% (>50%).",
      "Pinpointed Central (–$52.4K) and East (–$42.1K) as 70% of deep-discount losses, plus loss-making sub-categories (Tables –$17.7K, Bookcases –$3.5K) and top 4 losing states (TX, OH, PA, IL; >$70K combined loss).",
      "Built and deployed an interactive Streamlit dashboard with Plotly charts, KPI cards, and multi-dimensional filters (Year, Region, Category, Segment, Discount Range) alongside a 20% discount-cap recommendation."
    ],
    cvBullets: [
      "Analyzed 9,994 retail orders ($2.30M sales, $286K profit) in Python/pandas; found 1,393 orders discounted 30%+ caused –$135.4K in losses (Central & East: 70%) and flagged Tables (–$17.7K) and 4 losing states (TX, OH, PA, IL; >$70K loss).",
      "Deployed a public Streamlit & Plotly dashboard with dynamic filters (Year, Region, Category, Segment, Discount) and recommended a 20% discount cap and regional pricing audit."
    ],
    whatItShows: "End-to-end Python analytics, profit-leak root-cause investigation, interactive web app deployment and executive recommendations.",
    chart: {
      kind: "profit-leak",
      sales: "$2.30M",
      profit: "$286K",
      discountLoss: "-$135K",
      margin: "12.5% margin",
      centralEastShare: 70,
      orderLines: "9,994",
      filters: ["Year", "Region", "Category", "Segment", "Discount"]
    },
    details: {
      overview:
        "An end-to-end Python data analytics project investigating 9,994 retail order lines (2014–2017) to pinpoint hidden profit leaks across discounts, product sub-categories, and states, paired with a public Streamlit dashboard.",
      methodology: [
        "Cleaned and analyzed 9,994 Superstore order lines in Python using pandas and generated publication-ready charts with Matplotlib and Plotly.",
        "Segmented profit margins across discount bands (0% to >50%), regional discount exposure, product sub-categories, state-level P&L, and 2014–2017 annual trends (+51% sales, +89% profit).",
        "Built and deployed an interactive Streamlit web app with live KPI cards and filters for Year, Region, Category, Segment, and Discount Range."
      ],
      keyFindings: [
        "Profit turns negative past ~20% discount: 1,393 orders discounted 30%+ (14% of orders) lost –$135.4K, wiping out nearly half of net profit ($286.4K).",
        "Central (–$52.4K) and East (–$42.1K) absorbed 70% of deep-discount losses; Texas (–$25.7K), Ohio (–$17.0K), Pennsylvania (–$15.6K), and Illinois (–$12.6K) drove >$70K in combined losses.",
        "Furniture generated $742K in sales at only 2.5% margin, dragged down by Tables (–$17.7K, which earn +$13.0K when discounts stay below 30%)."
      ]
    }
  },
  {
    id: "superstore-dashboard",
    title: "Sales Performance Dashboard (SuperStore)",
    type: "Power BI project",
    cvType: "Power BI Project",
    year: "2026",
    company: "SuperStore Retail Dataset",
    liveLabel: "View Dashboard",
    liveUrl: "https://drive.google.com/drive/folders/1n7P-dCSB_EgPXspeghwBiyeFbDABWqn1?usp=drive_link",
    tools: ["Power BI", "Excel", "DAX"],
    cvTools: ["Power BI", "Excel", "DAX"],
    summary:
      "An interactive business dashboard that shows where sales and profit come from and which areas need attention.",
    bulletPoints: [
      "Analyzed $1.57M in sales and $175K in profit, shown through KPI cards.",
      "Built 13 visuals across region, segment, category, ship mode and state, with a Region slicer to filter the whole report.",
      "Found about 80% sales growth from 2019 to 2020, with the West region leading at 33% of total sales."
    ],
    cvBullets: [
      "Built an interactive dashboard analyzing $1.57M in sales and $175K in profit, with KPI cards, a Region slicer and 13 visuals across region, segment, category, ship mode and state.",
      "Identified about 80% sales growth from 2019 to 2020, with the West region leading at 33% of total sales, presented as clear, insight-driven visual reporting."
    ],
    whatItShows: "Dashboard design, DAX, KPI reporting and data storytelling.",
    chart: {
      kind: "dashboard",
      sales: "$1.57M",
      profit: "$175K",
      growth: "+80%",
      growthPeriod: "2019–2020",
      westShare: 33,
      visualCount: 13,
      dimensions: ["Region", "Segment", "Category", "Ship mode", "State"]
    },
    details: {
      overview:
        "An interactive business dashboard that shows where sales and profit come from and which areas need attention.",
      methodology: [
        "Analyzed $1.57M in sales and $175K in profit using Excel and custom DAX measures in Power BI.",
        "Built 13 coordinated visuals across region, segment, category, ship mode and state, connected to a Region slicer."
      ],
      keyFindings: [
        "Found about 80% sales growth from 2019 to 2020 across the sales dataset.",
        "West region led overall performance at 33% of total sales."
      ]
    }
  }
];

export const experience = [
  {
    role: "Co-Founder",
    organization: "Ponchogun",
    subtitle: "Handcrafted products page",
    location: "Dhaka, Bangladesh (Remote)",
    cvLocation: "Dhaka (Remote)",
    period: "Feb 2024 – Present",
    summary:
      "Ponchogun is an online page selling handmade and handcrafted products. I co-founded it and handled the setup, technical work, marketing and logistics.",
    highlights: [
      "Launched the page from scratch and optimized it for visibility and customer trust.",
      "Created and optimized the brand’s Instagram, TikTok and YouTube channels and managed digital marketing activities across them.",
      "Ran Facebook ad campaigns: a sales campaign that brought 10+ orders, and a page-like campaign that gained 3,000+ followers.",
      "Earned BDT 20,000+ in income through product sales from the page.",
      "Sourced handcrafted products at the lowest possible cost and provided logistics support for orders."
    ],
    cvBullets: [
      "Launched and manage an online handcrafted products page, handling setup, technical work and logistics, and sourcing products at the lowest possible cost.",
      "Ran Facebook ad campaigns that brought 10+ orders and 3,000+ followers; earned BDT 20,000+ in income from product sales."
    ],
    skillsUsed: [
      "Digital marketing",
      "Facebook Ads",
      "Social media management",
      "Sourcing",
      "Logistics",
      "Business ownership"
    ]
  },
  {
    role: "Data Entry Specialist",
    organization: "AQWAM Consultants",
    subtitle: "Part-time, Hybrid",
    location: "Dhaka, Bangladesh",
    cvLocation: "Dhaka (Part-time, Hybrid)",
    period: "Dec 2023 – Jun 2024",
    summary: "",
    highlights: [
      "Entered data from the property log books of Sheltech, a renowned builders company in Bangladesh, into Excel.",
      "Completed 30,000+ data entries accurately over 6 to 7 months.",
      "Reported progress to the supervisor every day."
    ],
    cvBullets: [
      "Accurately entered 30,000+ records into Excel from the property log books of Sheltech, a renowned builders company in Bangladesh, and reported progress daily to the supervisor."
    ],
    skillsUsed: [
      "Excel",
      "Accuracy",
      "Record keeping",
      "Daily reporting",
      "Time management"
    ]
  }
];

export const coCurricular = {
  role: "General Member, Leadership Development Program (LDP)",
  organization: "Jagannath University Career Club (JnUCC)",
  period: "2023",
  initiatives: [
    {
      name: "Uplift Your Career 3.0",
      detail:
        "Coordinated the logistics of a full-day career summit and liaised with corporate executives, civil service officials and study-abroad specialists to deliver masterclasses for 150+ students."
    },
    {
      name: "Have Power on PowerPoint & Presentation",
      detail:
        "Facilitated practical training sessions on executive slide architecture, visual storytelling and public speaking for 100+ attendees."
    }
  ]
};

export const competencies = [
  {
    category: "Financial Analysis",
    cvLine: "DCF valuation, WACC/CAPM, sensitivity analysis, Monte Carlo simulation, ratio analysis, Altman Z-score",
    items: [
      "DCF valuation",
      "WACC / CAPM",
      "Sensitivity analysis",
      "Monte Carlo simulation",
      "Ratio analysis",
      "Altman Z-score"
    ]
  },
  {
    category: "Data & Reporting",
    cvLine: "Advanced Excel, Power BI dashboards, SQL queries, Python (pandas, Plotly, Matplotlib, Streamlit), data-driven reporting",
    items: [
      "Advanced Excel",
      "Power BI (DAX, dashboards)",
      "SQL queries",
      "Python (pandas, Plotly, Streamlit)",
      "Data entry",
      "Data-driven reporting"
    ]
  },
  {
    category: "Digital Marketing & Content",
    cvCategory: "Digital & Content",
    cvLine: "Social media marketing, Facebook Ads, content creation, Canva design",
    items: [
      "Social media marketing",
      "Facebook Ads",
      "Page and channel optimization",
      "Content creation",
      "Canva design",
      "AI-assisted content writing"
    ]
  },
  {
    category: "Tools",
    cvLine: "Microsoft 365 (Excel, PowerPoint), Power BI, Python/Streamlit, GitHub, Crystal Ball, AI tools (Gemini, ChatGPT, Claude)",
    items: [
      "Microsoft 365 (Word, Excel, PowerPoint)",
      "Google Workspace",
      "Power BI",
      "Python / Streamlit & GitHub",
      "Crystal Ball",
      "AI tools (Gemini, ChatGPT, Claude)"
    ]
  },
  {
    category: "Languages",
    cvLine: "Bengali (Native), English (Professional), Hindi (Spoken)",
    items: [
      "Bengali (Native)",
      "English (Professional)",
      "Hindi (Spoken)"
    ]
  }
];

export const education = [
  {
    institution: "Jagannath University",
    displayInstitution: "Jagannath University, Dhaka",
    location: "Dhaka, Bangladesh",
    degree: "Bachelor of Business Administration (BBA) in Finance",
    period: "2023 – Present",
    result: "CGPA: 3.35 / 4.00",
    cvResult: "CGPA: 3.35/4.00"
  },
  {
    institution: "Dhaka College",
    displayInstitution: "Dhaka College, Dhaka",
    location: "Dhaka, Bangladesh",
    degree: "Higher Secondary Certificate (HSC), Business Studies",
    period: "2019 – 2020",
    result: "GPA: 5.00 / 5.00",
    cvResult: "GPA: 5.00/5.00"
  }
];

export const certifications = [
  {
    title: "Data Analytics Career Bootcamp",
    issuer: "Human Development Network Bangladesh (HDNB)",
    year: "2026",
    description:
      "Advanced Excel, Power BI, Looker Studio, SQL and Python, with dashboards and automated reports built from large business datasets.",
    inCv: true
  },
  {
    title: "Digital Marketing Basic to Advanced",
    issuer: "SR Dream IT",
    year: "2025",
    description:
      "Organic social media marketing, Canva design, AI-driven content writing, social media management tools, influencer research and email marketing.",
    inCv: true
  },
  {
    title: "Content Creation & Passive Income with AI",
    issuer: "Learning Bangladesh",
    year: "2025",
    description:
      "Prompt engineering, AI-assisted content writing, AI image and video tools, Canva and Gamma design, and social media content strategy.",
    inCv: true
  },
  {
    title: "AI Automation & AI Agents (No Code)",
    issuer: "Ostad Academy",
    year: "In progress",
    description: "",
    inCv: false
  }
];

export const references = [
  {
    name: "Dr. Md. Imran Hossain",
    title: "Associate Professor, Department of Finance, Jagannath University",
    email: "jnuimran@fin.jnu.ac.bd",
    phone: "+880 1918-338326",
    phoneHref: "+8801918338326"
  },
  {
    name: "SK. Alamgir Hossain",
    title: "Assistant Professor, Department of Finance, Jagannath University",
    email: "alamgir@fin.jnu.ac.bd",
    phone: "+88 01711246101",
    phoneHref: "+8801711246101"
  }
];

export const socialLinks = [
  {
    label: "Email",
    value: "rafatullah.r.h@gmail.com",
    href: "mailto:rafatullah.r.h@gmail.com"
  },
  {
    label: "Phone",
    value: "+880 1882222669",
    href: "tel:+8801882222669"
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/mdrafatullah",
    href: "https://www.linkedin.com/in/mdrafatullah/"
  },
  {
    label: "Portfolio",
    value: "mdrafatullah.vercel.app",
    href: "https://mdrafatullah.vercel.app/"
  }
];
