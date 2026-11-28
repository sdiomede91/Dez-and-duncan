import Image from "next/image";
import { Container } from "./ui";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#about", label: "About" },
];

export default function Header() {
  return (
    <header className="pt-[env(safe-area-inset-top,0px)]">
      <Container className="flex items-center justify-between gap-6 py-5 md:py-7">
        <a href="#top" className="flex items-center gap-3" aria-label="Dez & Duncan, back to top">
          <Image src="/assets/mark.png" alt="" width={670} height={473} priority className="h-9 w-auto md:h-10" />
          <span className="text-[0.95rem] font-semibold tracking-[0.14em] uppercase">Dez &amp; Duncan</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-[0.95rem] text-cocoa transition-colors hover:text-choc">
              {n.label}
            </a>
          ))}
          <a
            href="#samples"
            className="border border-choc px-4 py-2 text-[0.95rem] font-semibold transition-colors hover:bg-choc hover:text-cream"
          >
            Free samples
          </a>
        </nav>
        <a
          href="#samples"
          className="border border-choc px-3.5 py-2 text-sm font-semibold lg:hidden"
        >
          Free samples
        </a>
      </Container>
    </header>
  );
}
