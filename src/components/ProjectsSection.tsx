import Image from "next/image";
import Link from "next/link";

interface ArticleCardProps {
  image: string;
  title: string;
  date: string;
  link: string;
}

function ArticleCard({ image, title, date, link }: ArticleCardProps) {
  return (
    <article className="relative w-[80%]">
      <figure className="mb-5">
        <Image
          src={image}
          alt={title}
          width={720}
          height={480}
          className="w-full aspect-[3/2] object-cover block"
        />
      </figure>
      <div className="text-[24px] font-[450] leading-[29px]">{title}</div>
      <time className="text-[17px] font-[500] leading-[25px] tracking-[0.34px] uppercase">
        {date}
      </time>
      <Link href={link} className="absolute inset-0">
        <span className="sr-only">{title}</span>
      </Link>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <section className="py-[60px] px-[3.5vw]">
      <h2 className="text-[35px] font-[450] leading-[40px] tracking-[-0.35px] my-[35px]">
        Latest Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-10 items-start">
        <ArticleCard
          image="/images/cleaning.jpeg"
          title="HRMS Freelancer — open-source ERPNext extension for freelancer lifecycle management with automated multi-currency tax and GDPR-compliant audit trails"
          date="2024"
          link="/projects#hrms-freelancer"
        />
        <ArticleCard
          image="/images/car.jpeg"
          title="Dutch Tax Calculator — Python tool modeling Netherlands progressive tax brackets, allowances, and deductions for expats and freelancers"
          date="2024"
          link="/projects#dutch-tax-calculator"
        />
        <ArticleCard
          image="/images/black-mirror.jpeg"
          title="NL FinancePro — Dutch-market personal finance app with expense tracking, transaction categorization, and financial summaries"
          date="2023"
          link="/projects#nl-financepro"
        />
        <ArticleCard
          image="/images/tonic.jpeg"
          title="PyBooks — modular Python accounting system automating transaction tracking, income/expense management, and scalable financial reporting"
          date="2023"
          link="/projects#pybooks"
        />
        <ArticleCard
          image="/images/starbucks.jpeg"
          title="Blackline Reconciliation Automation at Medtronic — eliminated hundreds of manual hours monthly via Python validation scripts"
          date="2024"
          link="/projects#blackline-automation"
        />
        <ArticleCard
          image="/images/leadership.jpeg"
          title="EMEA Pricing Tariff Optimization at DHL Express — improved revenue integrity with complex SQL queries and automated Python pipelines"
          date="2022"
          link="/projects#dhl-pricing"
        />
      </div>
    </section>
  );
}
