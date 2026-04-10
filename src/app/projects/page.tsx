import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Projects — Hamed Rahmani",
};

interface Project {
  id: string;
  title: string;
  stack: string;
  tags: string[];
  bullets: string[];
}

const projects: Project[] = [
  {
    id: "hrms-freelancer",
    title: "HRMS Freelancer",
    stack: "Python · Frappe · ERPNext · REST APIs · Docker",
    tags: ["ERP", "Accounting Automation", "GDPR", "Open Source"],
    bullets: [
      "Open-source ERPNext extension for full-lifecycle freelancer management — contracts, self-service portals, invoice-based payments.",
      "Automated complex multi-currency tax, VAT, and withholding calculations.",
      "Strict EU compliance: GDPR, tax treaties, comprehensive audit trails.",
    ],
  },
  {
    id: "dutch-tax-calculator",
    title: "Dutch Tax Calculator",
    stack: "Python",
    tags: ["Tax", "Financial Modelling", "Netherlands", "Expat"],
    bullets: [
      "Localised financial tool for expats and freelancers to estimate Dutch income tax, net salary, and liabilities.",
      "Models the Netherlands' progressive tax brackets, localised allowances, and common deductions.",
    ],
  },
  {
    id: "nl-financepro",
    title: "NL FinancePro",
    stack: "Python · PHP",
    tags: ["Personal Finance", "Budgeting", "Reporting", "Netherlands"],
    bullets: [
      "Localised personal finance and budgeting application tailored for the Dutch market.",
      "Modules for expense tracking, transaction categorisation, and clear financial summaries.",
    ],
  },
  {
    id: "pybooks",
    title: "PyBooks",
    stack: "Python",
    tags: ["Accounting", "Bookkeeping", "Small Business"],
    bullets: [
      "Clean, modular, lightweight accounting system for small business and personal financial records.",
      "Automated workflows for transaction tracking, income/expense management, and scalable reports.",
    ],
  },
  {
    id: "blackline-automation",
    title: "Blackline Reconciliation Automation @ Medtronic",
    stack: "Blackline · Python · SAP S/4HANA · Power BI",
    tags: ["Process Automation", "Month-End Close", "Enterprise"],
    bullets: [
      "Spearheaded 100% automation of EMEA balance sheet reconciliations using Blackline workflows and Python validation scripts.",
      "Eliminated hundreds of manual hours monthly while ensuring strict IFRS/GAAP compliance.",
      "Built Power BI variance dashboards used by non-finance stakeholders.",
    ],
  },
  {
    id: "dhl-pricing",
    title: "EMEA Pricing Tariff Optimization @ DHL Express",
    stack: "SQL · Python · Express Billing System",
    tags: ["Revenue Integrity", "SOx", "Pricing Analytics"],
    bullets: [
      "Engineered complex SQL queries to analyse market data, configure tariffs, and audit pricing across EMEA.",
      "Improved financial data accuracy by 5% via automated SOx-compliant validation.",
      "Replaced legacy Excel tracking with Python pipelines, accelerating reporting cycles.",
    ],
  },
];

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main className="px-[3.5vw] pt-[140px] pb-[80px]">
        <h1 className="text-[8.7vw] md:text-[120px] font-[450] leading-[1] tracking-[-0.02em] text-[var(--color-dark)] mb-[40px]">
          Projects
        </h1>
        <p className="text-[20px] leading-[1.6] max-w-[640px] mb-[60px] opacity-80">
          A mix of open-source side projects and enterprise work. Most live at
          the intersection of finance, automation, and data engineering.
        </p>

        <div className="space-y-[60px]">
          {projects.map((p) => (
            <article
              key={p.id}
              id={p.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-x-5 gap-y-4 border-t border-[var(--color-dark)]/15 pt-10 scroll-mt-[120px]"
            >
              <div className="md:col-span-4">
                <h2 className="text-[32px] font-[450] leading-[1.15] mb-3">
                  {p.title}
                </h2>
                <p className="text-[14px] uppercase tracking-[1.5px] opacity-60">
                  {p.stack}
                </p>
              </div>
              <div className="md:col-span-8 space-y-4">
                <ul className="space-y-2 list-disc list-outside pl-5 text-[18px] leading-[1.5]">
                  {p.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[13px] uppercase tracking-[1.5px] border border-[var(--color-dark)]/30 rounded-full px-3 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
