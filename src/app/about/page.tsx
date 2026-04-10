import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "About — Hamed Rahmani",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="px-[3.5vw] pt-[140px] pb-[80px]">
        <h1 className="text-[8.7vw] md:text-[120px] font-[450] leading-[1] tracking-[-0.02em] text-[var(--color-dark)] mb-[60px]">
          About me
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-5 gap-y-12 mb-[80px]">
          <figure className="md:col-span-5">
            <img
              src="/images/hamed-headshot.png"
              alt="Hamed Rahmani"
              className="w-full object-cover rounded-[8px]"
            />
          </figure>
          <div className="md:col-span-7 md:col-start-7 space-y-6 text-[20px] leading-[1.6]">
            <p>
              I&apos;m Hamed — a Financial Data Specialist based in Maastricht,
              with 8+ years bridging General Ledger accounting and Data Science.
              Today I work as a General Ledger Accountant at Medtronic, where I
              automate balance sheet reconciliations using Blackline and Python,
              and translate variance analysis into Power BI dashboards for
              non-finance stakeholders.
            </p>
            <p>
              In parallel, I&apos;m a PhD Candidate at Maastricht University /
              UNU-MERIT, applying Machine Learning to economic policy. My
              research focuses on the risk factors of youth not in education,
              employment or training (NEET) — work that has produced 6
              peer-reviewed journal articles and presentations at conferences in
              the UK, Finland, China, Malaysia, Brazil, and Italy.
            </p>
            <p>
              Before Medtronic and academia, I worked as a Financial Data
              Analyst at DHL Express in EMEA pricing, and as an Inventory
              Analyst at Iran&apos;s largest automotive manufacturer where I
              cut inventory carrying costs by 15% with SAP S/4HANA.
            </p>
            <p>
              I&apos;m AWS Certified Solutions Architect, Microsoft Data Analyst
              Associate, and a Lean Six Sigma practitioner. I love the spot
              where finance, code, and economics overlap — and I&apos;m always
              up for a conversation about how data can make better business and
              policy decisions.
            </p>
          </div>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-x-5 gap-y-6 mb-[60px]">
          <h2 className="md:col-span-3 text-[24px] font-[500] uppercase tracking-[2px]">
            Quick facts
          </h2>
          <dl className="md:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 text-[18px]">
            <div>
              <dt className="opacity-60 uppercase text-[14px] tracking-[1.5px]">
                Based in
              </dt>
              <dd>Maastricht, Netherlands</dd>
            </div>
            <div>
              <dt className="opacity-60 uppercase text-[14px] tracking-[1.5px]">
                Currently
              </dt>
              <dd>GL Accountant @ Medtronic · PhD @ Maastricht University</dd>
            </div>
            <div>
              <dt className="opacity-60 uppercase text-[14px] tracking-[1.5px]">
                Languages
              </dt>
              <dd>English (Bilingual), Persian (Native), Dutch (A2)</dd>
            </div>
            <div>
              <dt className="opacity-60 uppercase text-[14px] tracking-[1.5px]">
                Interests
              </dt>
              <dd>Football, Boxing, Skiing, Mentoring grads, AI agents</dd>
            </div>
          </dl>
        </section>

        <div className="flex gap-4">
          <Link href="/cv" className="pill-button">
            See my CV <span>&rarr;</span>
          </Link>
          <Link href="/projects" className="pill-button">
            See my projects <span>&rarr;</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
