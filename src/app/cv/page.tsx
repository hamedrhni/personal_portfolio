import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "CV — Hamed Rahmani",
};

interface Role {
  company: string;
  title: string;
  location: string;
  dates: string;
  bullets: string[];
}

const experience: Role[] = [
  {
    company: "Medtronic",
    title: "General Ledger Accountant",
    location: "Heerlen, Netherlands",
    dates: "July 2024 — Present",
    bullets: [
      "Spearheaded 100% automation of balance sheet reconciliations using Blackline workflows and custom Python validation scripts, eliminating hundreds of manual hours monthly.",
      "Streamlined month-end close across EMEA via SAP S/4HANA and Redwood scheduling, ensuring on-time IFRS/GAAP reporting.",
      "Built Power BI dashboards that translated complex variance analysis into actionable insights for non-finance stakeholders.",
    ],
  },
  {
    company: "Maastricht University / UNU-MERIT",
    title: "PhD Candidate / Researcher in Economics & Management",
    location: "Maastricht, Netherlands",
    dates: "February 2021 — Present",
    bullets: [
      "Published 6 peer-reviewed journal articles applying Machine Learning (CART, Probit, Spatial Panel) to youth labour-market datasets.",
      "Processed and analysed large-scale socioeconomic data using Python (Pandas, Scikit-learn, NumPy) and R.",
      "Presented research at 8+ international conferences including the University of Leeds and the University of Helsinki.",
    ],
  },
  {
    company: "Ideaco",
    title: "Financial & Business Consultant",
    location: "Toronto, Canada",
    dates: "January 2023 — June 2024",
    bullets: [
      "Delivered 10–25% average revenue growth for SME clients via data-driven business planning, pricing optimisation, and market positioning.",
      "Developed predictive financial models in Python and Excel to forecast scenarios and visualise KPIs for startup founders.",
      "Evaluated budgets and financial data to ensure regulatory compliance and strategic alignment.",
    ],
  },
  {
    company: "DHL Express",
    title: "Financial Data Analyst",
    location: "Maastricht, Netherlands",
    dates: "September 2021 — January 2023",
    bullets: [
      "Engineered complex SQL queries to optimise EMEA pricing tariffs and audit billing, improving revenue integrity.",
      "Improved financial data accuracy by 5% via automated validation systems aligned with SOx and US GAAP / IFRS.",
      "Replaced legacy Excel tracking with Python data pipelines, accelerating reporting cycles.",
    ],
  },
  {
    company: "Irankhodro Co.",
    title: "Inventory Analyst / Financial Operations",
    location: "Tehran, Iran",
    dates: "August 2018 — August 2021",
    bullets: [
      "Reduced inventory carrying costs by 15% by redesigning supply-chain processes with SAP S/4HANA analytics and Operations Research.",
      "Implemented real-time SAP dashboards to optimise asset management across the value chain.",
      "Led monthly and year-end close including budgeting, forecasting, and liquidity planning.",
    ],
  },
  {
    company: "Bertina",
    title: "Business Analyst",
    location: "Tehran, Iran",
    dates: "June 2016 — July 2018",
    bullets: [
      "Drove a 25% revenue increase through digital marketing analytics and targeted keyword optimisation.",
      "Identified high-value customer segments via data mining and behavioural analysis.",
      "Produced data-driven reports that strengthened campaign ROI and marketing decision-making.",
    ],
  },
];

const education = [
  {
    degree: "PhD Candidate, Economics & Management",
    school: "Maastricht University / UNU-MERIT",
    dates: "2021 — Present",
    note: 'Thesis: "Risk Factors of Being a Youth Not in Education, Employment or Training (NEET) using Machine Learning"',
  },
  {
    degree: "MSc, Operations Research",
    school: "Allameh Tabataba'i University, Tehran",
    dates: "2016 — 2019",
  },
  {
    degree: "B.Eng, Industrial Engineering",
    school: "Khajeh Nasir Toosi University, Tehran",
    dates: "2011 — 2016",
  },
];

const certifications = [
  { name: "AI Agents Fundamentals — Hugging Face", year: "2025" },
  { name: "Microsoft Certified Data Analyst Associate", year: "2024" },
  { name: "Google Advanced Data Analytics Professional Certificate", year: "2024" },
  { name: "AWS Certified Solutions Architect", year: "2024" },
  { name: "SAP ERP Essential Training — LinkedIn Learning", year: "2023" },
  { name: "Scrum Master Certification — Coursera", year: "2022" },
];

const skills = {
  "Finance & ERP": "SAP S/4HANA, Blackline, Oracle, OneStream, Hyperion EPM, Redwood, Advanced Excel/VBA",
  "Data & Programming": "Python (Pandas, NumPy, Scikit-learn), SQL, R, ETL, Data Modeling",
  "BI & Visualization": "Power BI, Tableau, Google Data Studio, Dashboard Design",
  "Cloud & Automation": "AWS Solutions Architect, Azure Fundamentals, Power Automate, Power Apps",
  "AI & Machine Learning": "AI Agent Engineering, Prompt Engineering, Hugging Face, CART, Probit, Spatial Panel",
  "Methodologies": "Lean Six Sigma, Scrum, Agile, Operations Research",
};

export default function CVPage() {
  return (
    <>
      <Header />
      <main className="px-[3.5vw] pt-[140px] pb-[80px]">
        <h1 className="text-[8.7vw] md:text-[120px] font-[450] leading-[1] tracking-[-0.02em] text-[var(--color-dark)] mb-[60px]">
          Curriculum Vitae
        </h1>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-x-5 gap-y-6 mb-[80px]">
          <h2 className="md:col-span-3 text-[24px] font-[500] uppercase tracking-[2px]">
            Experience
          </h2>
          <div className="md:col-span-9 space-y-12">
            {experience.map((role) => (
              <article key={`${role.company}-${role.title}`}>
                <div className="flex flex-wrap justify-between items-baseline gap-2 mb-3">
                  <h3 className="text-[28px] font-[450] leading-[1.2]">
                    {role.title} <span className="opacity-60">·</span> {role.company}
                  </h3>
                  <time className="text-[15px] uppercase tracking-[1.5px] opacity-70">
                    {role.dates}
                  </time>
                </div>
                <p className="text-[15px] uppercase tracking-[1.5px] opacity-60 mb-4">
                  {role.location}
                </p>
                <ul className="space-y-2 list-disc list-outside pl-5 text-[18px] leading-[1.5]">
                  {role.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-x-5 gap-y-6 mb-[80px]">
          <h2 className="md:col-span-3 text-[24px] font-[500] uppercase tracking-[2px]">
            Education
          </h2>
          <div className="md:col-span-9 space-y-8">
            {education.map((e) => (
              <article key={e.degree}>
                <div className="flex flex-wrap justify-between items-baseline gap-2 mb-2">
                  <h3 className="text-[24px] font-[450]">{e.degree}</h3>
                  <time className="text-[15px] uppercase tracking-[1.5px] opacity-70">
                    {e.dates}
                  </time>
                </div>
                <p className="text-[18px] opacity-80">{e.school}</p>
                {e.note && <p className="text-[16px] opacity-60 mt-1">{e.note}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-x-5 gap-y-6 mb-[80px]">
          <h2 className="md:col-span-3 text-[24px] font-[500] uppercase tracking-[2px]">
            Certifications
          </h2>
          <ul className="md:col-span-9 space-y-3">
            {certifications.map((c) => (
              <li
                key={c.name}
                className="flex justify-between border-b border-[var(--color-dark)]/10 pb-3 text-[18px]"
              >
                <span>{c.name}</span>
                <span className="opacity-60">{c.year}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-x-5 gap-y-6 mb-[40px]">
          <h2 className="md:col-span-3 text-[24px] font-[500] uppercase tracking-[2px]">
            Skills
          </h2>
          <dl className="md:col-span-9 space-y-5">
            {Object.entries(skills).map(([group, list]) => (
              <div
                key={group}
                className="grid grid-cols-1 md:grid-cols-4 gap-2 border-b border-[var(--color-dark)]/10 pb-4"
              >
                <dt className="text-[16px] uppercase tracking-[1.5px] opacity-70">
                  {group}
                </dt>
                <dd className="md:col-span-3 text-[18px]">{list}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer />
    </>
  );
}
