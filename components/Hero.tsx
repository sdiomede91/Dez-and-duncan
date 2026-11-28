import { Container, ButtonLink } from "./ui";

export default function Hero() {
  return (
    <section id="top" className="pb-20 pt-10 md:pb-32 md:pt-20">
      <Container>
        <h1
          className="max-w-[15ch] font-display text-[3.25rem] leading-[0.98] tracking-[-0.015em] sm:text-[4.5rem] md:text-[6.25rem] lg:text-[7.5rem]"
          data-reveal
          style={{ ["--reveal-delay" as string]: "80ms" }}
        >
          Big-brand creative for the shop down the street.
        </h1>
        <div
          className="mt-10 grid gap-8 border-t border-line pt-8 md:mt-16 md:grid-cols-12 md:gap-6"
          data-reveal
          style={{ ["--reveal-delay" as string]: "180ms" }}
        >
          <p className="max-w-[46ch] text-lg leading-relaxed text-cocoa md:col-span-6 md:text-xl">
            Images, ads and short videos for local businesses, made with the polish the big brands pay for.
          </p>
          <div className="flex flex-col items-start gap-3 md:col-span-5 md:col-start-8 md:items-end md:text-right">
            <ButtonLink href="#samples">Get Free Sample Images</ButtonLink>
            <span className="text-sm text-cocoa">Free, no obligation. Takes two minutes.</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
