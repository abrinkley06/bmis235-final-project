// Concentration info, career data and quiz questions.
// Pay = approximate U.S. median annual pay, Bureau of Labor Statistics (2024).

const CONCENTRATIONS = {
  acc: {
    name: "Accounting",
    overview:
      "Accounting is the language of business. You learn how to record, report and audit financial information so that managers, investors and governments can trust a company's numbers.",
    fit: [
      "You are detail-oriented and like getting things exactly right",
      "You like clear rules and standards",
      "You want a stable career with a clear path to advancement"
    ],
    learn: [
      "Financial and managerial accounting",
      "Auditing and internal controls",
      "Individual and business taxation",
      "Accounting information systems"
    ],
    careers: [
      ["Public accountant / auditor (CPA)", "$82,000"],
      ["Tax accountant", "$82,000"],
      ["Forensic accountant", "$82,000"],
      ["Financial manager / controller", "$161,000"]
    ],
    outlook:
      "Most graduates start at public accounting firms (including the Big Four) or in corporate accounting departments. Many earn the CPA license, which usually requires 150 credit hours. Demand is steady, and accounting experience is a common path to CFO and other leadership roles."
  },

  econ: {
    name: "Economics",
    overview:
      "Economics studies how people, businesses and governments make choices with limited resources. You learn to explain and predict prices, markets, wages and policy effects using theory and data.",
    fit: [
      "You wonder why prices, wages and markets change",
      "You like building arguments from data and theory",
      "You follow news about the economy and policy"
    ],
    learn: [
      "Intermediate micro- and macroeconomics",
      "Econometrics and data analysis",
      "Money, banking and financial markets",
      "Public policy and international economics"
    ],
    careers: [
      ["Economic / research analyst", "$76,000"],
      ["Management consultant", "$101,000"],
      ["Budget analyst", "$87,000"],
      ["Economist (often requires grad school)", "$116,000"]
    ],
    outlook:
      "Economics graduates work in consulting, banking, government agencies and research. It is also strong preparation for law school, an MBA or a master's or Ph.D. in economics. Strong data skills make graduates especially competitive."
  },

  ent: {
    name: "Entrepreneurship",
    overview:
      "Entrepreneurship teaches you how to turn an idea into a business: spotting opportunities, testing ideas with real customers, raising money and growing a venture, whether it's your own startup or a new project inside an existing company.",
    fit: [
      "You've thought about starting your own business",
      "You're comfortable with risk and uncertainty",
      "You'd rather wear many hats than specialize"
    ],
    learn: [
      "Opportunity recognition and idea validation",
      "Business plans and pitching",
      "Startup finance and fundraising",
      "Growth and small business management"
    ],
    careers: [
      ["Startup founder / small business owner", "Varies widely"],
      ["Business development manager", "$101,000"],
      ["Product manager", "$100,000+"],
      ["Sales manager", "$138,000"]
    ],
    outlook:
      "Many graduates first join a startup or a growing company to build experience, then launch their own venture later. Pay is unpredictable early on, but the skills you build, like selling, leading and problem-solving, carry over to almost any business role."
  },

  fin: {
    name: "Finance",
    overview:
      "Finance is about managing money: deciding where to invest it, how to raise it and how to manage risk. You learn to value companies, build financial models and understand financial markets.",
    fit: [
      "You follow the stock market or enjoy investing",
      "You're comfortable with math and spreadsheets",
      "You're motivated by competitive, high-earning careers"
    ],
    learn: [
      "Corporate finance and valuation",
      "Investments and portfolio management",
      "Financial modeling in Excel",
      "Financial institutions and markets"
    ],
    careers: [
      ["Financial analyst", "$101,000"],
      ["Personal financial advisor", "$102,000"],
      ["Loan officer / commercial banker", "$74,000"],
      ["Financial manager", "$161,000"]
    ],
    outlook:
      "Graduates work in corporate finance, banking, wealth management and investment firms. Entry-level analyst jobs can involve long hours but offer high pay and fast growth. Certifications like the CFA or CFP can help you advance."
  },

  hr: {
    name: "Human Resource Management",
    overview:
      "Human Resource Management focuses on an organization's most important resource: its people. You learn how to hire, train, pay, motivate and keep employees, and how to build a fair and healthy workplace culture.",
    fit: [
      "You're a good listener whom people come to for help",
      "You care about fairness and workplace culture",
      "You're interested in what motivates people"
    ],
    learn: [
      "Recruiting and selecting employees",
      "Compensation and benefits",
      "Training and development",
      "Employment law and labor relations"
    ],
    careers: [
      ["HR specialist / recruiter", "$72,000"],
      ["Training and development specialist", "$66,000"],
      ["HR business partner / generalist", "$72,000+"],
      ["Human resources manager", "$141,000"]
    ],
    outlook:
      "Every organization with employees needs HR, so jobs exist in nearly every industry. Many start as recruiters or HR coordinators and move into management. Certifications like the SHRM-CP can help you advance."
  },

  ib: {
    name: "International Business",
    overview:
      "International Business prepares you to work across borders. You learn how companies trade, compete and operate in different countries, and how culture, politics and economics shape global business.",
    fit: [
      "You'd love to study or work abroad",
      "You're interested in other cultures and languages",
      "You want a career that might involve travel"
    ],
    learn: [
      "Global business strategy",
      "International trade and finance",
      "Cross-cultural management",
      "Global marketing and supply chains"
    ],
    careers: [
      ["Global logistics / trade specialist", "$80,000"],
      ["International market research analyst", "$76,000"],
      ["Trade compliance officer", "$78,000"],
      ["International business development manager", "$101,000+"]
    ],
    outlook:
      "Graduates work for multinational companies, exporters, government agencies and NGOs. It pairs well with a second concentration like marketing, finance or supply chain. Study abroad and a second language make you much more competitive."
  },

  law: {
    name: "Law and Public Policy",
    overview:
      "Law and Public Policy examines how laws, regulations and government decisions shape business, and how businesses influence policy. It's great preparation for law school or for careers in government and compliance.",
    fit: [
      "You're thinking about law school",
      "You enjoy debate and persuasive writing",
      "You care about ethics and how rules affect people"
    ],
    learn: [
      "Business law and contracts",
      "Regulation and public policy",
      "Business ethics",
      "Legal research and writing"
    ],
    careers: [
      ["Compliance officer", "$78,000"],
      ["Policy analyst / legislative aide", "$70,000+"],
      ["Paralegal", "$61,000"],
      ["Lawyer (requires law school)", "$151,000"]
    ],
    outlook:
      "Many students go on to law school after graduation. Others go straight into compliance, government, lobbying or nonprofit work. Compliance jobs are growing as regulations become more complex."
  },

  mis: {
    name: "Management Information Systems",
    overview:
      "MIS connects business and technology. You learn how organizations use data, databases, software and networks to solve problems, and how to explain technology to business decision-makers.",
    fit: [
      "You enjoy technology and learning new software",
      "You like solving problems with data",
      "You'd enjoy connecting tech teams with business teams"
    ],
    learn: [
      "Databases and SQL",
      "Systems analysis and design",
      "Data analytics and visualization",
      "Cybersecurity and web development basics"
    ],
    careers: [
      ["Systems / business analyst", "$104,000"],
      ["Data analyst / data scientist", "$112,000"],
      ["Information security analyst", "$124,000"],
      ["IT project manager", "$100,000"]
    ],
    outlook:
      "MIS graduates are in high demand across every industry, not only tech companies. Starting pay is among the highest in business, and AI, cybersecurity and data analytics are creating new roles every year."
  },

  mkt: {
    name: "Marketing",
    overview:
      "Marketing is about understanding customers and creating value for them. You learn how to research what people want, build brands, set prices and promote products through digital and traditional channels.",
    fit: [
      "You notice ads, branding and why people buy things",
      "You enjoy creative projects and social media",
      "You're comfortable presenting and pitching ideas"
    ],
    learn: [
      "Consumer behavior",
      "Marketing research and analytics",
      "Digital and social media marketing",
      "Brand management and advertising"
    ],
    careers: [
      ["Market research analyst", "$76,000"],
      ["Digital / social media marketing specialist", "$70,000"],
      ["Brand or product manager", "$100,000+"],
      ["Marketing manager", "$161,000"]
    ],
    outlook:
      "Marketing jobs exist in every industry, from sports and entertainment to healthcare and tech. Data and digital skills are increasingly important, and many marketers move up to brand or marketing management."
  },

  ops: {
    name: "Operations and Supply Chain Management",
    overview:
      "Operations and Supply Chain Management is about how products and services are made and delivered. You learn how to plan, source, produce and ship efficiently while improving quality and reducing waste.",
    fit: [
      "You like making processes faster and more efficient",
      "You enjoy planning, scheduling and organizing",
      "You like puzzles with many moving parts"
    ],
    learn: [
      "Supply chain and logistics management",
      "Purchasing and sourcing",
      "Quality management and Lean / Six Sigma",
      "Project management and forecasting"
    ],
    careers: [
      ["Logistician / supply chain analyst", "$80,000"],
      ["Purchasing agent / buyer", "$72,000"],
      ["Operations research analyst", "$91,000"],
      ["Operations / project manager", "$100,000+"]
    ],
    outlook:
      "Recent supply chain disruptions showed how important this field is, and demand for supply chain talent remains strong. Graduates work in manufacturing, retail, healthcare, transportation and tech companies."
  }
};

// ---------- Quick quiz: 10 multiple-choice questions ----------
// Each option adds points to one or more concentrations.

const SHORT_QUIZ = [
  {
    q: "Which class sounds the most interesting to you?",
    options: [
      { t: "Accounting: tracking and reporting where money goes", s: { acc: 2, fin: 1 } },
      { t: "Economics: why markets and prices behave the way they do", s: { econ: 2, law: 1 } },
      { t: "Marketing: why people buy what they buy", s: { mkt: 2, ent: 1 } },
      { t: "Information Systems: data, apps and technology", s: { mis: 2, ops: 1 } },
      { t: "Organizational Behavior: how people work together", s: { hr: 2, ib: 1 } }
    ]
  },
  {
    q: "In a group project, which role do you usually take?",
    options: [
      { t: "I keep track of the details and check the numbers", s: { acc: 2, fin: 1 } },
      { t: "I come up with the big idea", s: { ent: 2, mkt: 1 } },
      { t: "I make the schedule and keep everyone on track", s: { ops: 2, hr: 1 } },
      { t: "I handle the tech: spreadsheets, slides and tools", s: { mis: 2, ops: 1 } },
      { t: "I present and persuade the audience", s: { law: 2, mkt: 1 } },
      { t: "I make sure everyone gets along and is heard", s: { hr: 2, ib: 1 } }
    ]
  },
  {
    q: "What does your dream workplace look like?",
    options: [
      { t: "A large firm with a clear career ladder", s: { acc: 2, fin: 1 } },
      { t: "A startup, or a business I own", s: { ent: 2, mis: 1 } },
      { t: "A global company with offices around the world", s: { ib: 2, ops: 1 } },
      { t: "A creative agency or brand team", s: { mkt: 2 } },
      { t: "A government office, nonprofit or law firm", s: { law: 2, econ: 1 } },
      { t: "A tech company", s: { mis: 2, ent: 1 } }
    ]
  },
  {
    q: "Which business problem would you most like to solve?",
    options: [
      { t: "A company is losing money and nobody knows why", s: { acc: 2, fin: 1 } },
      { t: "Store shelves are empty because shipments keep arriving late", s: { ops: 2, ib: 1 } },
      { t: "A great product isn't selling", s: { mkt: 2, ent: 1 } },
      { t: "Good employees keep quitting", s: { hr: 2 } },
      { t: "A company's data is a mess and nobody can find anything", s: { mis: 2 } },
      { t: "A new regulation might hurt local businesses", s: { law: 2, econ: 1 } }
    ]
  },
  {
    q: "What do you read or watch for fun?",
    options: [
      { t: "Stock market and investing news", s: { fin: 2, econ: 1 } },
      { t: "Startup stories and shows like Shark Tank", s: { ent: 2, mkt: 1 } },
      { t: "World news and travel content", s: { ib: 2, econ: 1 } },
      { t: "Tech reviews and new gadgets", s: { mis: 2 } },
      { t: "Politics, courtroom dramas or true crime", s: { law: 2 } },
      { t: "Social media trends and clever ads", s: { mkt: 2 } }
    ]
  },
  {
    q: "How do you feel about math?",
    options: [
      { t: "I love it. The more numbers, the better.", s: { fin: 2, econ: 1, acc: 1 } },
      { t: "I like it when it's practical and has a right answer", s: { acc: 2, ops: 1 } },
      { t: "I'm fine with it when it involves data and technology", s: { mis: 2, ops: 1 } },
      { t: "I'm okay with it in small doses", s: { mkt: 1, hr: 1, law: 1 } },
      { t: "I'd rather work with ideas and people", s: { hr: 2, ent: 1, ib: 1 } }
    ]
  },
  {
    q: "What matters most to you in a career?",
    options: [
      { t: "High earning potential", s: { fin: 2, acc: 1 } },
      { t: "Stability and job security", s: { acc: 2, ops: 1 } },
      { t: "Freedom to be my own boss", s: { ent: 2 } },
      { t: "Helping people", s: { hr: 2, law: 1 } },
      { t: "Room to be creative", s: { mkt: 2, ent: 1 } },
      { t: "Travel and new experiences", s: { ib: 2 } }
    ]
  },
  {
    q: "Which strength describes you best?",
    options: [
      { t: "Organized and detail-oriented", s: { acc: 2, ops: 1 } },
      { t: "Analytical. I like finding patterns.", s: { econ: 2, fin: 1, mis: 1 } },
      { t: "A people person and good communicator", s: { hr: 2, mkt: 1 } },
      { t: "Creative and full of ideas", s: { mkt: 2, ent: 1 } },
      { t: "Good at solving problems with technology", s: { mis: 2 } },
      { t: "Persuasive. I can win an argument.", s: { law: 2 } }
    ]
  },
  {
    q: "Which summer internship would you pick?",
    options: [
      { t: "An accounting firm during tax season", s: { acc: 2 } },
      { t: "An investment bank or wealth management firm", s: { fin: 2 } },
      { t: "The marketing team at a sports brand", s: { mkt: 2 } },
      { t: "The data and IT team at a hospital", s: { mis: 2 } },
      { t: "Logistics at a global shipping company", s: { ops: 2, ib: 1 } },
      { t: "A legislator's office or a law firm", s: { law: 2, econ: 1 } },
      { t: "Recruiting and HR at a large company", s: { hr: 2 } },
      { t: "A startup incubator", s: { ent: 2 } }
    ]
  },
  {
    q: "Where do you see yourself in 10 years?",
    options: [
      { t: "A CPA or a company's CFO", s: { acc: 2, fin: 1 } },
      { t: "Running my own company", s: { ent: 2 } },
      { t: "Leading a marketing or brand team", s: { mkt: 2 } },
      { t: "Managing projects in another country", s: { ib: 2, ops: 1 } },
      { t: "Leading a tech or data team", s: { mis: 2 } },
      { t: "Working as a lawyer, policy expert or economist", s: { law: 2, econ: 2 } },
      { t: "Leading people and culture at a company", s: { hr: 2 } }
    ]
  }
];

// ---------- Full quiz: 50 statements rated 1-5 ----------
// Five statements per concentration. They are interleaved below so
// statements for the same concentration don't appear back to back.

const LONG_STATEMENTS = {
  acc: [
    "I like making sure numbers are exactly right.",
    "I'm comfortable following clear rules and standards.",
    "I'd like a career with a clear licensing path, like becoming a CPA.",
    "I usually catch small mistakes other people miss.",
    "I'd enjoy figuring out exactly where a company's money went."
  ],
  econ: [
    "I'm curious why prices, wages and markets change.",
    "I enjoy reading about the economy, government policy or world news.",
    "I like building arguments with data and theory.",
    "I'd enjoy forecasting trends like inflation or unemployment.",
    "I might want to go to graduate school for a research-focused field."
  ],
  ent: [
    "I've thought about starting my own business.",
    "I'm comfortable taking risks when the outcome is uncertain.",
    "I like coming up with new ideas and testing them.",
    "I'd rather wear many hats than focus on one specialty.",
    "I'm motivated even without a boss telling me what to do."
  ],
  fin: [
    "I follow the stock market or enjoy learning about investing.",
    "I like deciding whether something is worth the money.",
    "I'm comfortable working with math and spreadsheets under pressure.",
    "I'm motivated by competitive, high-earning careers.",
    "I'd enjoy helping people or companies grow and manage their money."
  ],
  hr: [
    "I enjoy helping people work through conflicts.",
    "I care a lot about workplace culture and fairness.",
    "I'd like to help hire, train and develop people.",
    "Friends often come to me when they need someone to listen.",
    "I'm interested in what motivates people and makes teams work."
  ],
  ib: [
    "I'd love to study or work abroad.",
    "I'm interested in other cultures and languages.",
    "I like thinking about how global events affect businesses.",
    "I'm comfortable working with people from very different backgrounds.",
    "I'd like a career that involves travel."
  ],
  law: [
    "I'm interested in law school or a legal career.",
    "I enjoy debating and building persuasive arguments.",
    "I care about how government rules and laws affect businesses.",
    "I like reading closely and interpreting complex documents.",
    "I'm interested in ethics and doing things the right way."
  ],
  mis: [
    "I enjoy working with technology and learning new software.",
    "I like solving problems with data, spreadsheets or code.",
    "I'm the person friends ask for help with tech.",
    "I'd enjoy explaining technology to people who aren't tech experts.",
    "I'm interested in cybersecurity, AI or how apps are built."
  ],
  mkt: [
    "I notice ads and branding, and I wonder why people buy things.",
    "I enjoy creative work like design, writing or social media.",
    "I like figuring out what customers really want.",
    "I'm comfortable presenting and pitching ideas.",
    "I'd enjoy running a campaign and measuring how well it worked."
  ],
  ops: [
    "I like making processes faster and more efficient.",
    "I'm interested in how products get made and delivered.",
    "I enjoy planning, scheduling and organizing.",
    "I like solving puzzles with lots of moving parts.",
    "I'd enjoy improving quality and cutting waste."
  ]
};

const LONG_QUIZ = [];
const LONG_KEYS = Object.keys(LONG_STATEMENTS);
for (let i = 0; i < 5; i++) {
  for (let j = 0; j < LONG_KEYS.length; j++) {
    // Rotate the order each round so the pattern isn't obvious.
    const key = LONG_KEYS[(j * 3 + i * 7) % LONG_KEYS.length];
    LONG_QUIZ.push({ key: key, t: LONG_STATEMENTS[key][i] });
  }
}
