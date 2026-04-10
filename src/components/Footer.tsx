export function Footer() {
  const marqueeText = "GET IN TOUCH ";

  return (
    <footer id="contact" className="overflow-hidden relative scroll-mt-0">
      <div className="bg-[#1a1a1a] text-white px-[3.5vw] pt-[60px] pb-[15px]">
        {/* Marquee */}
        <div className="overflow-hidden mx-[-3.5vw]">
          <div className="flex w-max animate-[marquee-left_40s_linear_infinite]">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="text-[8.7vw] font-[450] tracking-[1.25px] uppercase flex-shrink-0 px-[1vw] leading-[1.2]"
              >
                {marqueeText}
              </span>
            ))}
          </div>
          <div className="flex w-max animate-[marquee-right_40s_linear_infinite]">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="text-[8.7vw] font-[450] tracking-[1.25px] uppercase flex-shrink-0 px-[1vw] leading-[1.2]"
              >
                {marqueeText}
              </span>
            ))}
          </div>
        </div>

        {/* Contact Area */}
        <div className="flex flex-col md:grid md:grid-cols-12 gap-x-[18px] gap-y-8 mt-10 md:mt-16">
          <div className="md:col-span-6">
            <figure className="inline-block w-[50px] h-[50px] md:w-[60px] md:h-[60px] rounded-full overflow-hidden mr-3 align-middle">
              <img
                src="/images/hamed-headshot.png"
                alt="Hamed Rahmani"
                className="w-full h-full object-cover"
              />
            </figure>
            <span className="text-[24px] md:text-[4.2vw] font-[450]">
              I&apos;d love to hear from you!
            </span>
          </div>
          <div className="md:col-span-6 flex flex-col sm:flex-row items-start sm:items-end gap-3 sm:gap-[15px] md:pb-[30px]">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=hamedrhn@gmail.com&su=Hello%20Hamed"
              target="_blank"
              rel="noopener noreferrer"
              className="pill-button border-white text-white hover:bg-white hover:text-[#1a1a1a]"
            >
              Email me <span>&rarr;</span>
            </a>
            <a
              href="https://www.linkedin.com/in/hamerhn"
              target="_blank"
              rel="noopener noreferrer"
              className="pill-button border-white text-white hover:bg-white hover:text-[#1a1a1a]"
            >
              LinkedIn <span>&rarr;</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between gap-2 text-[14px] md:text-[17px] mt-8">
          <span>&copy;2026 Hamed Rahmani</span>
          <a
            href="https://smith-cordell.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Made with &hearts; by studio:sc&reg;
          </a>
        </div>
      </div>
    </footer>
  );
}
