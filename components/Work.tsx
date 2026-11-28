import Image from "next/image";
import { work, type WorkItem } from "@/content/site";
import { Container, SectionHead } from "./ui";

const aspectClass: Record<WorkItem["size"], string> = {
  wide: "aspect-[4/3]",
  tall: "aspect-[4/5] md:aspect-auto md:min-h-0 md:flex-1",
  square: "aspect-square",
};
const shapeLabel: Record<WorkItem["size"], string> = {
  wide: "Landscape · 4:3",
  tall: "Portrait · 4:5",
  square: "Square · 1:1",
};
const colClass: Record<WorkItem["size"], string> = {
  wide: "md:col-span-7",
  tall: "md:col-span-5",
  square: "md:col-span-4",
};

function Media({ item }: { item: WorkItem }) {
  if (!item.src) {
    return (
      <div className="placeholder-tile flex h-full w-full flex-col justify-between p-5 md:p-6">
        <span className="label text-cocoa">Placeholder</span>
        <span className="label text-cocoa/70">{shapeLabel[item.size]}</span>
      </div>
    );
  }
  if (/\.(mp4|webm|mov)$/i.test(item.src)) {
    return (
      <video
        src={item.src}
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        aria-label={item.alt || item.title}
      />
    );
  }
  return (
    <Image
      src={item.src}
      alt={item.alt || item.title}
      fill
      sizes="(min-width: 768px) 58vw, 100vw"
      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
    />
  );
}

export default function Work() {
  return (
    <section id="work" className="scroll-mt-6 border-t border-line py-20 md:py-28">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <SectionHead className="md:col-span-5" label="Selected work" title="Work that looks like it cost more than it did." />
          <p className="max-w-[52ch] self-end text-lg leading-relaxed text-cocoa md:col-span-5 md:col-start-8" data-reveal>
            Product shots, social ads and short videos, made for the kind of businesses that keep a town running. New
            pieces go up here as projects wrap.
          </p>
        </div>

        <ul className="mt-12 grid gap-x-6 gap-y-10 md:mt-16 md:grid-cols-12 md:gap-y-14">
          {work.map((item, i) => (
            <li
              key={i}
              className={`group flex flex-col gap-4 ${colClass[item.size]}`}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${(i % 3) * 90}ms` }}
            >
              <div className={`relative w-full overflow-hidden bg-paper ${aspectClass[item.size]}`}>
                <Media item={item} />
              </div>
              <div className="flex flex-col gap-1">
                <span className="label text-cocoa">
                  {item.kind}
                  {item.client ? ` · ${item.client}` : ""}
                </span>
                <span className="font-display text-xl leading-snug">{item.title}</span>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
