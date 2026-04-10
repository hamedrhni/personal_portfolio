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

export default function BlogPostsSection() {
  return (
    <section className="py-[60px] px-[3.5vw]">
      <h2 className="text-[35px] font-[450] leading-[40px] tracking-[-0.35px] my-[35px]">
        Latest Publications
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-10 items-start">
        <ArticleCard
          image="/images/noem.jpeg"
          title="Unravelling the NEET Phenomenon: A Systematic Literature Review and Meta-analysis of Risk Factors for Youth Not in Education, Employment or Training"
          date="2024 — Int. Journal of Adolescence and Youth"
          link="/publications#neet-meta-analysis"
        />
        <ArticleCard
          image="/images/farfetch.jpeg"
          title="Risk factors of becoming NEET youth in Iran: A machine learning approach"
          date="2023 — Int. Journal of Economics and Management Engineering"
          link="/publications#neet-machine-learning"
        />
      </div>
    </section>
  );
}
