import { site } from "@/content/site";
import { Container } from "./ui";
import SampleForm from "./SampleForm";

export default function Samples() {
  return (
    <section id="samples" className="scroll-mt-0 py-20 md:py-28">
      <Container className="grid gap-12 md:grid-cols-12 md:gap-6">
        <div className="flex flex-col gap-6 md:col-span-4" data-reveal>
          <span className="label text-cocoa">Free samples</span>
          <h2 className="font-display text-[2.5rem] leading-[1.02] md:text-[3.5rem]">Get free sample images.</h2>
          <p className="max-w-[40ch] text-lg leading-relaxed text-cocoa">
            Tell us a little about your business. We&rsquo;ll make a few sample images and email them to you. No cost
            and no obligation.
          </p>
          <p className="text-cocoa">
            Rather just email?
            <br />
            <a href={`mailto:${site.email}`} className="text-choc underline decoration-line underline-offset-4 hover:decoration-choc">
              {site.email}
            </a>
          </p>
        </div>
        <div className="md:col-span-7 md:col-start-6" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
          <SampleForm />
        </div>
      </Container>
    </section>
  );
}
