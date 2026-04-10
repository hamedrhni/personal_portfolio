import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Publications — Hamed Rahmani",
};

interface Publication {
  id: string;
  authors: string;
  year: string;
  title: string;
  journal: string;
  status?: string;
}

const publications: Publication[] = [
  {
    id: "neet-meta-analysis",
    authors: "Rahmani, H., Groot, W., and Rahmani, A. M.",
    year: "2024",
    title:
      "Unravelling the NEET Phenomenon: A Systematic Literature Review and Meta-analysis of Risk Factors for Youth Not in Education, Employment or Training",
    journal: "International Journal of Adolescence and Youth",
  },
  {
    id: "neet-spatial-iran",
    authors: "Rahmani, H., Groot, W., Arsenijevic, J., and Rahmani, A. M.",
    year: "2024",
    title:
      "Analysing the Macroeconomic Determinants of NEET Youth in Iran: A Spatial Panel Data Approach",
    journal: "Under Review",
    status: "Under Review",
  },
  {
    id: "neet-machine-learning",
    authors: "Rahmani, H., and Groot, W.",
    year: "2023",
    title:
      "Risk factors of becoming NEET youth in Iran: A machine learning approach",
    journal: "International Journal of Economics and Management Engineering",
  },
];

const conferences = [
  "University of Leeds — United Kingdom",
  "University of Helsinki — Finland",
  "International conference — China",
  "International conference — Malaysia",
  "International conference — Brazil",
  "International conference — Italy",
];

const editorial = [
  "International Journal of Adolescence and Youth — Editorial Board / Peer Reviewer",
  "BMC Public Health — Peer Reviewer",
  "Journal of Business and Economic Development — Peer Reviewer",
];

export default function PublicationsPage() {
  return (
    <>
      <Header />
      <main className="px-[3.5vw] pt-[140px] pb-[80px]">
        <h1 className="text-[8.7vw] md:text-[120px] font-[450] leading-[1] tracking-[-0.02em] text-[var(--color-dark)] mb-[40px]">
          Publications
        </h1>
        <p className="text-[20px] leading-[1.6] max-w-[640px] mb-[60px] opacity-80">
          Peer-reviewed research applying Machine Learning to youth labour
          markets and economic policy, plus international conference talks and
          editorial service.
        </p>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-x-5 gap-y-6 mb-[80px]">
          <h2 className="md:col-span-3 text-[24px] font-[500] uppercase tracking-[2px]">
            Journal Articles
          </h2>
          <div className="md:col-span-9 space-y-10">
            {publications.map((pub) => (
              <article
                key={pub.id}
                id={pub.id}
                className="border-t border-[var(--color-dark)]/15 pt-6 scroll-mt-[120px]"
              >
                <div className="flex flex-wrap justify-between items-baseline gap-2 mb-3">
                  <time className="text-[15px] uppercase tracking-[1.5px] opacity-60">
                    {pub.year}
                  </time>
                  {pub.status && (
                    <span className="text-[13px] uppercase tracking-[1.5px] border border-[var(--color-dark)]/30 rounded-full px-3 py-1">
                      {pub.status}
                    </span>
                  )}
                </div>
                <h3 className="text-[26px] font-[450] leading-[1.25] mb-3">
                  {pub.title}
                </h3>
                <p className="text-[16px] opacity-70 mb-1">{pub.authors}</p>
                <p className="text-[16px] italic opacity-80">{pub.journal}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-x-5 gap-y-6 mb-[60px]">
          <h2 className="md:col-span-3 text-[24px] font-[500] uppercase tracking-[2px]">
            Conferences
          </h2>
          <ul className="md:col-span-9 space-y-3 text-[18px]">
            {conferences.map((c) => (
              <li
                key={c}
                className="border-b border-[var(--color-dark)]/10 pb-3"
              >
                {c}
              </li>
            ))}
          </ul>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-x-5 gap-y-6">
          <h2 className="md:col-span-3 text-[24px] font-[500] uppercase tracking-[2px]">
            Editorial Service
          </h2>
          <ul className="md:col-span-9 space-y-3 text-[18px]">
            {editorial.map((e) => (
              <li
                key={e}
                className="border-b border-[var(--color-dark)]/10 pb-3"
              >
                {e}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
