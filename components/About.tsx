import Image from "next/image";
import { Container } from "./ui";

export default function About() {
  return (
    <section id="about" className="scroll-mt-0 bg-choc py-20 text-milk md:py-28">
      <Container className="grid gap-14 md:grid-cols-12 md:gap-6">
        <div className="flex flex-col gap-6 md:col-span-5" data-reveal>
          <span className="label text-milk/70">About the name</span>
          <h2 className="font-display text-[2.125rem] leading-[1.05] text-cream md:text-[2.75rem]">
            Named after two chocolate labs.
          </h2>
          <div className="flex max-w-[52ch] flex-col gap-5 text-lg leading-relaxed">
            <p>
              Dez came first. He&rsquo;s six now, and for my wife and me he was basically our first kid. Both of his
              parents were black labs, and every puppy in the litter came out black except him. He&rsquo;s calm, steady
              and very hard to rattle.
            </p>
            <p>
              Duncan showed up two years ago, when our plates were already full. Dez had been so easy that a second dog
              seemed like a simple idea. Duncan was not simple. He&rsquo;s also the most affectionate dog we&rsquo;ve
              ever known: a true Velcro dog who can run five miles and still wants to be right next to you.
            </p>
            <p className="text-cream">
              They&rsquo;re what we want to be for the businesses we work with. Dependable like Dez. All in, like Duncan.
            </p>
          </div>
        </div>

        <figure className="flex flex-col gap-3 md:col-span-6 md:col-start-7" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src="/assets/dez-duncan-porch.jpg"
              alt="Two chocolate labs lying side by side on the back steps"
              fill
              sizes="(min-width: 768px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="label text-milk/70">Duncan, left, and Dez</figcaption>
        </figure>
      </Container>
    </section>
  );
}
