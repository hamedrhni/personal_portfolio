import Link from "next/link";

export function HeroSection() {
  const headline = "Hi there, I'm Hamed. I am a Financial Data Analyst.";

  return (
    <section className="bg-[#e5e5e5] min-h-screen flex flex-col justify-between px-[3.5vw] pt-[100px] md:pt-[120px] pb-[40px] md:pb-[60px] mb-[40px] overflow-clip relative">
      <div className="overflow-hidden mx-[-3.5vw]">
        <div className="flex w-max animate-[marquee-left_30s_linear_infinite]">
          {Array.from({ length: 4 }).map((_, i) => (
            <h1
              key={i}
              className="text-[8.7vw] font-[450] leading-[1] tracking-[-0.02em] whitespace-nowrap text-[var(--color-dark)] flex-shrink-0 px-[1vw]"
            >
              {headline}
            </h1>
          ))}
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-8 md:gap-8">
        <div className="max-w-[430px] order-2 md:order-1">
          <p className="text-[16px] md:text-[clamp(18px,1.7vw,1.7vw)] font-[450] leading-[1.4] mb-6 text-[var(--color-dark)]">
            I have 8+ years bridging finance and data science, currently working
            as a General Ledger Accountant at Medtronic while pursuing a PhD in
            Economics at Maastricht University, applying Machine Learning to
            real-world business and policy challenges.
          </p>
          <Link href="/cv" className="pill-button">
            Check out my CV <span>&rarr;</span>
          </Link>
        </div>
        <figure className="relative w-[70%] md:w-[48%] shrink-0 order-1 md:order-2 mx-auto md:mx-0">
          <img
            src="/images/hamed-headshot.png"
            alt="Hamed Rahmani"
            className="w-full object-contain"
          />
        </figure>
      </div>
    </section>
  );
}
