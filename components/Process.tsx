import { steps } from "@/content/site";
import { Container, SectionHead } from "./ui";

export default function Process() {
  return (
    <section id="how" className="scroll-mt-6 border-t border-line py-20 md:py-28">
      <Container className="grid gap-12 md:grid-cols-12 md:gap-6">
        <div className="md:sticky md:top-10 md:col-span-4 md:self-start">
          <SectionHead label="How it works" title="Easy on your end.">
            <p className="max-w-[36ch] leading-relaxed text-cocoa">
              Three steps, and most of the work is ours.
            </p>
          </SectionHead>
        </div>
        <ol className="md:col-span-7 md:col-start-6">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-[5rem_minmax(0,1fr)] md:gap-6 md:py-10"
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}
            >
              <span className="font-display text-[2.5rem] leading-none text-leash md:text-[3.5rem]" aria-hidden>
                {i + 1}
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="font-display text-[1.75rem] leading-tight md:text-[2rem]">{s.title}</h3>
                <p className="max-w-[52ch] text-lg leading-relaxed text-cocoa">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
