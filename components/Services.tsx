import { services } from "@/content/site";
import { Container, SectionHead } from "./ui";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-6 border-t border-line py-20 md:py-28">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <SectionHead label="Services" title="Three things, done well." />
          <p className="max-w-[52ch] self-end text-lg leading-relaxed text-cocoa md:col-span-6 md:col-start-7" data-reveal>
            You run the business. We handle how it looks online, so your posts, ads and listings hold their own next
            to the national chains.
          </p>
        </div>
        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-8">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="flex flex-col gap-4 border-t-2 border-choc pt-6"
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}
            >
              <span className="label text-leash">{s.label}</span>
              <h3 className="font-display text-[1.75rem] leading-tight">{s.title}</h3>
              <p className="leading-relaxed text-cocoa">{s.body}</p>
              <div className="mt-2 flex flex-col gap-2">
                <span className="label text-cocoa">Good for</span>
                <ul className="flex flex-col gap-1.5">
                  {s.goodFor.map((g) => (
                    <li key={g} className="border-b border-line pb-1.5 text-[0.95rem]">
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
