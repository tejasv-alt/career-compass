// ============================================================
// CareerCompass AI — Core Data Module
// All static content (careers, exams, scholarships, assessment)
// lives here so the rest of the app stays purely behavioural.
// ============================================================

// Trait dimensions used across the Career DNA Assessment,
// the AI Mentor, and the Skill Gap Analyzer.
export const TRAITS = ["analytical", "creative", "social", "leadership", "technical", "detail"];

export const TRAIT_LABELS = {
  analytical: "Analytical Thinking",
  creative: "Creative Expression",
  social: "People & Communication",
  leadership: "Leadership & Drive",
  technical: "Technical Aptitude",
  detail: "Precision & Discipline"
};

// ----------------------------------------------------------
// CAREERS
// traits: relative weight 0-10 per dimension, used for matching
// ----------------------------------------------------------
export const CAREERS = [
  {
    id: "swe",
    name: "Software Engineer",
    category: "Technology",
    icon: "💻",
    blurb: "Designs and builds the systems that run on every screen you touch.",
    overview: "Software engineers turn ideas into working products — websites, apps, and the invisible systems behind them. The work blends logical problem-solving with constant learning as tools evolve.",
    eligibility: "10+2 with Physics, Chemistry, Maths (PCM) → B.Tech/B.E. in CS/IT, or any degree + strong portfolio via bootcamps/self-study.",
    skills: ["Programming (Python/JS)", "Data Structures & Algorithms", "Git & Version Control", "Problem Decomposition", "System Design"],
    salaryRange: "₹6L – ₹45L+ per annum (India, entry to senior)",
    demand: "Very High",
    demandNote: "Consistently top-hired role across every industry, not just tech.",
    growth: "Engineer → Senior Engineer → Tech Lead / Architect → Engineering Manager or Staff/Principal IC track.",
    examIds: ["jee", "bitsat"],
    subjects: ["Mathematics", "Computer Science", "Physics"],
    traits: { analytical: 9, creative: 5, social: 3, leadership: 4, technical: 10, detail: 7 }
  },
  {
    id: "data-scientist",
    name: "Data Scientist",
    category: "Technology",
    icon: "📊",
    blurb: "Finds the story hidden inside messy numbers and builds models that predict what's next.",
    overview: "Data scientists clean, analyse, and model data to help organisations make decisions — from recommending movies to predicting disease outbreaks.",
    eligibility: "PCM in 10+2 → B.Tech/B.Sc in CS, Statistics, or Maths, often followed by a specialised Masters.",
    skills: ["Statistics & Probability", "Python/R", "Machine Learning", "SQL", "Data Visualisation"],
    salaryRange: "₹7L – ₹40L+ per annum",
    demand: "Very High",
    demandNote: "Every data-rich industry (finance, health, retail) is hiring aggressively.",
    growth: "Analyst → Data Scientist → Senior DS → Lead/ML Architect → Head of Data.",
    examIds: ["jee", "cuet"],
    subjects: ["Mathematics", "Computer Science", "Economics"],
    traits: { analytical: 10, creative: 4, social: 3, leadership: 3, technical: 8, detail: 8 }
  },
  {
    id: "ux-designer",
    name: "UX/Product Designer",
    category: "Design",
    icon: "🎨",
    blurb: "Shapes how products feel — making complex things simple and a joy to use.",
    overview: "UX designers research user needs and craft interfaces and flows that make digital products intuitive. Part psychologist, part visual artist, part problem solver.",
    eligibility: "Any stream in 10+2 → B.Des / BFA / portfolio-based entry; design bootcamps also accepted by many employers.",
    skills: ["User Research", "Wireframing & Prototyping", "Figma/Sketch", "Visual Design", "Usability Testing"],
    salaryRange: "₹5L – ₹30L+ per annum",
    demand: "High",
    demandNote: "Growing fast as companies compete on user experience, not just features.",
    growth: "Junior Designer → Product Designer → Lead Designer → Design Manager / Head of Design.",
    examIds: ["uceed", "nid"],
    subjects: ["Art", "Psychology", "Computer Science"],
    traits: { analytical: 4, creative: 10, social: 6, leadership: 3, technical: 5, detail: 7 }
  },
  {
    id: "doctor",
    name: "Doctor (MBBS)",
    category: "Science",
    icon: "🩺",
    blurb: "Diagnoses, treats, and cares for people through some of their hardest moments.",
    overview: "Doctors apply deep biological knowledge to diagnose and treat illness. The path is long and rigorous, but offers a stable, respected, and deeply meaningful career.",
    eligibility: "10+2 with Physics, Chemistry, Biology (PCB) → NEET → MBBS (5.5 yrs) → optional specialisation (MD/MS).",
    skills: ["Biology & Physiology", "Clinical Reasoning", "Empathy & Communication", "Stress Resilience", "Attention to Detail"],
    salaryRange: "₹6L – ₹35L+ per annum (higher with specialisation/private practice)",
    demand: "Very High",
    demandNote: "India has a persistent doctor shortage relative to population.",
    growth: "MBBS → Resident → Specialist (MD/MS) → Consultant → Department Head / Private Practice.",
    examIds: ["neet"],
    subjects: ["Biology", "Chemistry", "Physics"],
    traits: { analytical: 8, creative: 2, social: 8, leadership: 5, technical: 5, detail: 9 }
  },
  {
    id: "biotech-researcher",
    name: "Biotechnology Researcher",
    category: "Science",
    icon: "🧬",
    blurb: "Works at the edge of biology and engineering — from vaccines to gene editing.",
    overview: "Biotech researchers design experiments and develop products in genetics, pharmaceuticals, and agriculture. A research-driven path for the deeply curious.",
    eligibility: "PCB in 10+2 → B.Tech/B.Sc Biotechnology → M.Sc/PhD for serious research roles.",
    skills: ["Lab Techniques", "Molecular Biology", "Research Methodology", "Data Analysis", "Scientific Writing"],
    salaryRange: "₹4L – ₹25L+ per annum (PhD/R&D roles higher)",
    demand: "Medium-High",
    demandNote: "Expanding steadily with India's growing pharma and agri-biotech sectors.",
    growth: "Research Associate → Scientist → Senior Scientist → Principal Investigator / R&D Head.",
    examIds: ["neet", "gate"],
    subjects: ["Biology", "Chemistry", "Mathematics"],
    traits: { analytical: 9, creative: 5, social: 3, leadership: 3, technical: 7, detail: 9 }
  },
  {
    id: "ca",
    name: "Chartered Accountant",
    category: "Commerce",
    icon: "💼",
    blurb: "Masters the language of money — audits, tax, and financial strategy for businesses.",
    overview: "CAs handle auditing, taxation, and financial advisory. It's a self-paced, exam-driven path that doesn't require an expensive degree to start.",
    eligibility: "Any stream in 10+2 (Commerce preferred) → CA Foundation → Intermediate → Articleship → CA Final.",
    skills: ["Accounting Standards", "Taxation", "Financial Analysis", "Auditing", "Attention to Detail"],
    salaryRange: "₹6L – ₹30L+ per annum",
    demand: "High",
    demandNote: "Every business of every size eventually needs a CA.",
    growth: "Article Trainee → CA → Senior Manager → Partner / CFO.",
    examIds: ["ca-foundation"],
    subjects: ["Accountancy", "Economics", "Mathematics"],
    traits: { analytical: 8, creative: 2, social: 4, leadership: 4, technical: 4, detail: 10 }
  },
  {
    id: "investment-banker",
    name: "Investment Banker / Finance Analyst",
    category: "Commerce",
    icon: "📈",
    blurb: "Advises companies on raising money, mergers, and big financial decisions.",
    overview: "Finance analysts and investment bankers model company valuations, structure deals, and advise on capital strategy — high pressure, high reward.",
    eligibility: "Commerce/Maths in 10+2 → B.Com/BBA/Economics → MBA (Finance) for top roles.",
    skills: ["Financial Modelling", "Valuation", "Excel/PowerPoint", "Market Awareness", "Negotiation"],
    salaryRange: "₹8L – ₹50L+ per annum",
    demand: "High",
    demandNote: "Cyclical but consistently strong in metro financial hubs.",
    growth: "Analyst → Associate → VP → Director → Managing Director.",
    examIds: ["cat", "cuet"],
    subjects: ["Economics", "Mathematics", "Accountancy"],
    traits: { analytical: 9, creative: 3, social: 6, leadership: 6, technical: 4, detail: 8 }
  },
  {
    id: "lawyer",
    name: "Lawyer / Advocate",
    category: "Law",
    icon: "⚖️",
    blurb: "Argues, drafts, and negotiates — turning rules into resolutions.",
    overview: "Lawyers represent clients, draft contracts, and argue cases. The field rewards sharp argument-building, persuasive writing, and resilience under scrutiny.",
    eligibility: "Any stream in 10+2 → CLAT/LSAT → 5-year integrated BA LLB, or 3-year LLB after any graduation.",
    skills: ["Legal Research", "Argumentation & Debate", "Drafting & Writing", "Negotiation", "Reading Comprehension"],
    salaryRange: "₹4L – ₹30L+ per annum (litigation varies widely; corporate law higher)",
    demand: "High",
    demandNote: "Corporate law, IP, and cyber law are the fastest-growing niches.",
    growth: "Associate → Senior Associate → Partner, or independent practice → Senior Counsel.",
    examIds: ["clat"],
    subjects: ["Political Science", "English", "History"],
    traits: { analytical: 7, creative: 4, social: 8, leadership: 6, technical: 2, detail: 7 }
  },
  {
    id: "civil-services",
    name: "Civil Services Officer (IAS/IPS/IFS)",
    category: "Government",
    icon: "🏛️",
    blurb: "Shapes and runs the policies that affect millions of lives.",
    overview: "Civil servants administer government policy at the district, state, or national level — from law and order to public welfare schemes.",
    eligibility: "Any graduation degree → UPSC Civil Services Examination (Prelims, Mains, Interview).",
    skills: ["General Awareness", "Policy Analysis", "Decision-Making", "Public Communication", "Ethical Judgement"],
    salaryRange: "₹9L – ₹25L+ per annum (plus allowances, housing, perks)",
    demand: "Medium",
    demandNote: "Extremely limited seats relative to applicants — high prestige, high competition.",
    growth: "Trainee Officer → District-level posting → State Secretariat → Central Secretariat / Cabinet Secretary track.",
    examIds: ["upsc"],
    subjects: ["Political Science", "History", "Geography"],
    traits: { analytical: 7, creative: 3, social: 8, leadership: 9, technical: 2, detail: 7 }
  },
  {
    id: "defence-officer",
    name: "Defence Officer (Army/Navy/Air Force)",
    category: "Government",
    icon: "🎖️",
    blurb: "Leads and protects — disciplined service at the front line of national security.",
    overview: "Defence officers lead teams in high-stakes environments, combining physical discipline, tactical thinking, and unwavering accountability.",
    eligibility: "10+2 (PCM for technical entries) → NDA / CDS → rigorous physical & psychological selection → academy training.",
    skills: ["Physical Fitness", "Tactical Thinking", "Leadership Under Pressure", "Discipline", "Teamwork"],
    salaryRange: "₹6L – ₹20L+ per annum (plus allowances, pension)",
    demand: "Medium",
    demandNote: "Stable demand with limited, fiercely competitive intake each year.",
    growth: "Lieutenant → Captain/Major → Colonel → Brigadier and above.",
    examIds: ["nda", "cds"],
    subjects: ["Mathematics", "Physics", "Physical Education"],
    traits: { analytical: 5, creative: 2, social: 6, leadership: 10, technical: 4, detail: 7 }
  },
  {
    id: "entrepreneur",
    name: "Startup Founder / Entrepreneur",
    category: "Entrepreneurship",
    icon: "🚀",
    blurb: "Builds something from nothing — product, team, and market, all at once.",
    overview: "Founders identify problems worth solving and build companies around the solution. No fixed eligibility — just relentless execution, resilience, and resourcefulness.",
    eligibility: "No formal requirement; a relevant degree (Business, Engineering, Design) helps but isn't mandatory. Real eligibility is a validated idea + ability to execute.",
    skills: ["Problem Identification", "Resourcefulness", "Sales & Persuasion", "Basic Finance", "Team Leadership"],
    salaryRange: "Highly variable — ₹0 to crores; income tied directly to venture success",
    demand: "High",
    demandNote: "India's startup ecosystem is among the largest globally and still expanding.",
    growth: "Idea → MVP → Seed funding → Scale → Series A/B+ → Exit or sustained growth.",
    examIds: ["cat"],
    subjects: ["Economics", "Business Studies", "Computer Science"],
    traits: { analytical: 6, creative: 8, social: 8, leadership: 10, technical: 4, detail: 4 }
  },
  {
    id: "digital-marketer",
    name: "Digital Marketing Strategist",
    category: "Entrepreneurship",
    icon: "📣",
    blurb: "Turns attention into audience, and audience into customers, all online.",
    overview: "Digital marketers plan campaigns across search, social, and content to grow brands. A fast-moving field that rewards creativity backed by data.",
    eligibility: "Any stream in 10+2 → BBA/B.Com/Mass Comm, or certification-driven entry (Google/HubSpot/Meta certificates).",
    skills: ["SEO/SEM", "Content Strategy", "Analytics (GA4)", "Social Media Management", "Copywriting"],
    salaryRange: "₹3.5L – ₹22L+ per annum",
    demand: "High",
    demandNote: "Every business with an online presence needs this skill set.",
    growth: "Executive → Strategist → Marketing Manager → Head of Growth / CMO.",
    examIds: ["cuet"],
    subjects: ["Business Studies", "English", "Psychology"],
    traits: { analytical: 6, creative: 8, social: 7, leadership: 5, technical: 4, detail: 5 }
  },
  {
    id: "architect",
    name: "Architect",
    category: "Design",
    icon: "🏗️",
    blurb: "Designs the spaces people live, work, and gather in.",
    overview: "Architects blend creative vision with structural and regulatory know-how to design buildings and spaces that are functional and beautiful.",
    eligibility: "PCM in 10+2 → NATA/JEE Paper 2 → B.Arch (5 years).",
    skills: ["Spatial Design", "CAD/BIM Software", "Structural Awareness", "Sketching", "Project Management"],
    salaryRange: "₹4L – ₹25L+ per annum",
    demand: "Medium-High",
    demandNote: "Steady demand tied to construction and urban development cycles.",
    growth: "Junior Architect → Project Architect → Principal Architect → Own Practice/Firm Partner.",
    examIds: ["nata"],
    subjects: ["Mathematics", "Physics", "Art"],
    traits: { analytical: 6, creative: 9, social: 4, leadership: 4, technical: 7, detail: 8 }
  },
  {
    id: "psychologist",
    name: "Psychologist / Counsellor",
    category: "Science",
    icon: "🧠",
    blurb: "Helps people understand their minds and navigate life's hardest moments.",
    overview: "Psychologists assess and support mental health and behaviour, working in clinics, schools, or organisations. Deep listening meets scientific method.",
    eligibility: "Any stream (Psychology helps) in 10+2 → BA/BSc Psychology → MA/MSc → licensure for clinical practice.",
    skills: ["Active Listening", "Psychological Assessment", "Research Methods", "Empathy", "Report Writing"],
    salaryRange: "₹3.5L – ₹18L+ per annum",
    demand: "High",
    demandNote: "Rising rapidly as mental health awareness grows across India.",
    growth: "Counsellor → Clinical Psychologist → Senior Therapist → Private Practice / Organisational Head.",
    examIds: ["cuet"],
    subjects: ["Psychology", "Biology", "Sociology"],
    traits: { analytical: 6, creative: 3, social: 9, leadership: 3, technical: 2, detail: 6 }
  },
  {
    id: "civil-engineer",
    name: "Civil Engineer",
    category: "Technology",
    icon: "🏢",
    blurb: "Builds the roads, bridges, and infrastructure a country runs on.",
    overview: "Civil engineers plan, design, and oversee construction of infrastructure — from flyovers to water systems — combining physics with project execution.",
    eligibility: "PCM in 10+2 → B.Tech/B.E. Civil Engineering → optional M.Tech for specialisation.",
    skills: ["Structural Analysis", "AutoCAD", "Site Management", "Surveying", "Material Science"],
    salaryRange: "₹3.5L – ₹20L+ per annum",
    demand: "Medium-High",
    demandNote: "Tied closely to government infrastructure spending — currently strong in India.",
    growth: "Site Engineer → Project Engineer → Project Manager → Director of Operations.",
    examIds: ["jee", "gate"],
    subjects: ["Physics", "Mathematics", "Chemistry"],
    traits: { analytical: 8, creative: 3, social: 4, leadership: 5, technical: 8, detail: 8 }
  },
  {
    id: "policy-analyst",
    name: "Public Policy Analyst",
    category: "Government",
    icon: "📜",
    blurb: "Researches the evidence behind the laws and programs that shape society.",
    overview: "Policy analysts research and evaluate government programs, helping shape better, evidence-based decisions in think tanks, NGOs, or ministries.",
    eligibility: "Any stream in 10+2 → BA Economics/Political Science → Masters in Public Policy (MPP) recommended.",
    skills: ["Research & Data Analysis", "Policy Writing", "Economics", "Stakeholder Communication", "Critical Thinking"],
    salaryRange: "₹4L – ₹20L+ per annum",
    demand: "Medium",
    demandNote: "A growing niche as governments lean more on data-driven policy.",
    growth: "Research Associate → Policy Analyst → Senior Fellow → Director of Policy.",
    examIds: ["cuet", "upsc"],
    subjects: ["Economics", "Political Science", "Sociology"],
    traits: { analytical: 8, creative: 3, social: 6, leadership: 5, technical: 3, detail: 7 }
  },
  {
    id: "graphic-animator",
    name: "Animator / VFX Artist",
    category: "Design",
    icon: "🎬",
    blurb: "Brings stories to life frame by frame, for film, games, and ads.",
    overview: "Animators and VFX artists create visual storytelling for entertainment and advertising, working at the intersection of art and software craft.",
    eligibility: "Any stream in 10+2 → diploma/degree in Animation/VFX (portfolio matters more than the degree itself).",
    skills: ["2D/3D Animation Software", "Storyboarding", "Visual Storytelling", "Rendering & Lighting", "Patience & Iteration"],
    salaryRange: "₹3L – ₹18L+ per annum",
    demand: "Medium-High",
    demandNote: "Growing with India's gaming and OTT content boom.",
    growth: "Junior Animator → Animator → Lead Animator → Art/Animation Director.",
    examIds: ["nid"],
    subjects: ["Art", "Computer Science", "Literature"],
    traits: { analytical: 3, creative: 10, social: 3, leadership: 3, technical: 6, detail: 7 }
  }
];

export const CATEGORIES = ["Technology", "Science", "Commerce", "Law", "Government", "Design", "Entrepreneurship"];

// ----------------------------------------------------------
// CAREER DNA ASSESSMENT — 18 Likert questions
// Each maps to one or two traits with a weight.
// Scale: 1 (Strongly Disagree) .. 5 (Strongly Agree)
// ----------------------------------------------------------
export const ASSESSMENT_QUESTIONS = [
  { id: "q1", text: "I enjoy breaking a big problem into smaller, logical steps.", weights: { analytical: 1 } },
  { id: "q2", text: "I often come up with original ideas that surprise people.", weights: { creative: 1 } },
  { id: "q3", text: "I'd rather spend an afternoon talking with people than alone with a book.", weights: { social: 1 } },
  { id: "q4", text: "I naturally take charge when a group needs direction.", weights: { leadership: 1 } },
  { id: "q5", text: "I'm comfortable learning new software, gadgets, or technical tools.", weights: { technical: 1 } },
  { id: "q6", text: "I notice small errors that others tend to miss.", weights: { detail: 1 } },
  { id: "q7", text: "I like making decisions based on data rather than gut feeling.", weights: { analytical: 1 } },
  { id: "q8", text: "I enjoy drawing, designing, writing, or making music in my free time.", weights: { creative: 1 } },
  { id: "q9", text: "I find it easy to convince others of my point of view.", weights: { social: 0.6, leadership: 0.4 } },
  { id: "q10", text: "I'm energised by responsibility, even when it's stressful.", weights: { leadership: 1 } },
  { id: "q11", text: "I'm curious about how machines, code, or systems work internally.", weights: { technical: 1 } },
  { id: "q12", text: "I prefer to finish a task perfectly rather than just finish it fast.", weights: { detail: 1 } },
  { id: "q13", text: "I enjoy puzzles, logic games, or strategy-based challenges.", weights: { analytical: 1 } },
  { id: "q14", text: "I get bored doing the same routine task the same way every time.", weights: { creative: 0.7 } },
  { id: "q15", text: "I genuinely enjoy helping someone work through a personal problem.", weights: { social: 1 } },
  { id: "q16", text: "I've organised an event, team, or project without being asked.", weights: { leadership: 1 } },
  { id: "q17", text: "I'd enjoy a job where I'm constantly working with numbers or code.", weights: { technical: 0.7, analytical: 0.3 } },
  { id: "q18", text: "I keep my notes, files, and schedule carefully organised.", weights: { detail: 1 } }
];

// ----------------------------------------------------------
// ENTRANCE EXAMS
// ----------------------------------------------------------
export const EXAMS = [
  { id: "jee", name: "JEE Main / Advanced", type: "Engineering", eligibility: "PCM in 10+2, min. 75% (varies by board).", timeline: "Main: Jan & Apr • Advanced: May (for JEE Main top scorers)", tips: "Master NCERT first, then move to advanced problem sets. Solve previous 10 years' papers under timed conditions.", forCareers: ["swe", "data-scientist", "civil-engineer", "architect"] },
  { id: "neet", name: "NEET (UG)", type: "Medical", eligibility: "PCB in 10+2, min. 50% (varies by category).", timeline: "Held once annually, typically May.", tips: "NCERT Biology is non-negotiable — it covers ~80% of questions. Time-box mock tests weekly from Class 11.", forCareers: ["doctor", "biotech-researcher"] },
  { id: "clat", name: "CLAT (Common Law Admission Test)", type: "Law", eligibility: "Any stream in 10+2, min. 45%.", timeline: "December, for the following academic year.", tips: "Read editorials daily for comprehension + current affairs. Practice legal reasoning passages weekly.", forCareers: ["lawyer"] },
  { id: "cat", name: "CAT (Common Admission Test)", type: "Management", eligibility: "Bachelor's degree, min. 50% (for MBA admission).", timeline: "Late November, registration from August.", tips: "Build a strong quant + DILR foundation early; verbal ability improves fastest through daily reading.", forCareers: ["investment-banker", "entrepreneur"] },
  { id: "upsc", name: "UPSC Civil Services Examination", type: "Government", eligibility: "Any Bachelor's degree; age 21–32.", timeline: "Prelims: June • Mains: Sept • Interview: Feb-Apr (next year).", tips: "Start with NCERT base for Prelims. Keep a daily newspaper + current affairs notes habit from year one.", forCareers: ["civil-services", "policy-analyst"] },
  { id: "nda", name: "NDA (National Defence Academy) Exam", type: "Defence", eligibility: "10+2 (PCM for Air Force/Navy Tech); age 16.5–19.5, unmarried.", timeline: "Twice a year — April & September.", tips: "Physical fitness prep should start at least 6 months ahead alongside written exam prep.", forCareers: ["defence-officer"] },
  { id: "cds", name: "CDS (Combined Defence Services) Exam", type: "Defence", eligibility: "Bachelor's degree; age limits vary by entry (19–25).", timeline: "Twice a year — alongside NDA cycle.", tips: "Focus heavily on English and General Knowledge alongside the SSB interview prep.", forCareers: ["defence-officer"] },
  { id: "uceed", name: "UCEED (Design Entrance)", type: "Design", eligibility: "10+2 in any stream.", timeline: "January, for IIT design programs.", tips: "Practice visual reasoning and sketching daily; build a small portfolio of observational drawings.", forCareers: ["ux-designer"] },
  { id: "nid", name: "NID DAT (Design Aptitude Test)", type: "Design", eligibility: "10+2 in any stream.", timeline: "Prelims: Jan • Mains: Feb-Mar.", tips: "Keep a sketchbook habit; study design fundamentals — colour, form, composition — not just trends.", forCareers: ["ux-designer", "graphic-animator"] },
  { id: "nata", name: "NATA (National Aptitude Test in Architecture)", type: "Architecture", eligibility: "PCM in 10+2, min. 50%.", timeline: "Multiple sessions, Mar–Jun.", tips: "Practice freehand sketching and 2D/3D visualisation daily for at least 3 months prior.", forCareers: ["architect"] },
  { id: "ca-foundation", name: "CA Foundation", type: "Commerce", eligibility: "Class 12 pass, any stream (registration possible after Class 10).", timeline: "May & November cycles.", tips: "Build strong fundamentals in Accounts and Law first — they carry forward into every later level.", forCareers: ["ca"] },
  { id: "gate", name: "GATE (Graduate Aptitude Test in Engineering)", type: "Engineering PG", eligibility: "B.Tech/B.E. or final-year students.", timeline: "February, registration from August-September.", tips: "Useful for M.Tech admission and PSU recruitment — start subject-wise revision at least 8 months ahead.", forCareers: ["biotech-researcher", "civil-engineer"] },
  { id: "bitsat", name: "BITSAT", type: "Engineering", eligibility: "PCM in 10+2, min. 75%.", timeline: "May-June, multiple slots.", tips: "Speed matters more here than in JEE — practice timed mocks to build accuracy under pressure.", forCareers: ["swe"] },
  { id: "cuet", name: "CUET (Common University Entrance Test)", type: "Undergraduate", eligibility: "10+2 in any stream.", timeline: "May, for Central University admissions.", tips: "Pick domain subjects matching your intended degree; general test section rewards consistent practice.", forCareers: ["data-scientist", "investment-banker", "digital-marketer", "psychologist", "policy-analyst"] }
];

// ----------------------------------------------------------
// SCHOLARSHIPS
// ----------------------------------------------------------
export const SCHOLARSHIPS = [
  { id: "ntse", name: "NTSE (National Talent Search Examination)", provider: "NCERT / Govt. of India", eligibility: "Class 10 students, all streams.", timeline: "Stage I: Nov (state-level) • Stage II: May (national)", benefit: "Monthly scholarship through UG and PG study for qualifiers.", tips: "Build strong fundamentals in Maths, Science & Social Science by Class 9 — the test rewards conceptual depth." },
  { id: "inspire", name: "INSPIRE Scholarship", provider: "Dept. of Science & Technology, Govt. of India", eligibility: "Top 1% in Class 12 boards, pursuing Science degree.", timeline: "Applications open after board results, around June-July.", benefit: "₹80,000 per year for 5 years during a Science Bachelor's/Master's.", tips: "Maintain top board percentile and apply within deadline — it's largely merit-and-documentation based." },
  { id: "pmss", name: "PM Scholarship Scheme", provider: "Ministry of Defence / Home Affairs", eligibility: "Wards of Defence/Para-military personnel, pursuing professional degrees.", timeline: "Applications usually open August-October via National Scholarship Portal.", benefit: "₹2,500–3,000/month for professional degree courses.", tips: "Keep all dependent/relationship certificates ready in advance — documentation delays are the top rejection reason." },
  { id: "minority-scholarship", name: "Post-Matric Scholarship for Minorities", provider: "Ministry of Minority Affairs", eligibility: "Minority community students, family income below prescribed limit.", timeline: "Rolling, via National Scholarship Portal — apply early in the academic year.", benefit: "Covers tuition + maintenance allowance, varies by course.", tips: "Apply on the NSP portal as soon as the academic year starts — funds are limited and processed on a rolling basis." },
  { id: "aicte-pragati", name: "AICTE Pragati Scholarship (for girls)", provider: "AICTE", eligibility: "Female students in technical diploma/degree programs, family income < ₹8L.", timeline: "Applications open with the academic year, typically Sept-Oct.", benefit: "₹50,000 per year for tuition and incidental expenses.", tips: "Only one girl per family is eligible at a time, so coordinate within the household before applying." },
  { id: "kvpy-legacy", name: "Research Fellowship for Science Aspirants", provider: "Various Central/State bodies", eligibility: "Strong aptitude in Science, typically Class 11-Masters level.", timeline: "Varies by scheme — check state and central notifications each academic year.", benefit: "Monthly fellowship/stipend supporting research-oriented study.", tips: "Build a genuine project or research interest early — interviews favour depth over breadth." },
  { id: "state-merit", name: "State Merit Scholarship (varies by state)", provider: "State Education Departments", eligibility: "Top rank-holders in state board exams, income criteria may apply.", timeline: "Typically opens 1-2 months after board results.", benefit: "Varies by state — tuition waivers or fixed annual grants.", tips: "Check your specific state education portal — these are easy to miss since they aren't nationally advertised." },
  { id: "private-csr", name: "Corporate CSR Scholarships (e.g. Tata, Reliance Foundation)", provider: "Private Foundations", eligibility: "Merit-cum-means based, varies per foundation.", timeline: "Usually opens June-August, check individual foundation sites.", benefit: "Tuition support, sometimes mentorship and internship access too.", tips: "These often value a strong personal essay as much as marks — invest real time in your application story." }
];
