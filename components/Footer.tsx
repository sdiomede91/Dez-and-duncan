import Image from "next/image";
import { site } from "@/content/site";
import { Container } from "./ui";

export default function Footer() {
  const social = site.social.filter((s) => s.url);
  return (
    <footer className="border-t border-line pb-[max(2.5rem,env(safe-area-inset-bottom,0px))] pt-16 md:pt-20">
      <Container className="grid gap-12 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-6">
          <Image src="/assets/logo.png" alt="Dez & Duncan" width={966} height={593} className="h-auto w-40" />
        </div>
        <div className={`flex flex-col gap-3 md:col-span-3 ${social.length ? "md:col-start-7" : "md:col-start-10"}`}>
          <span className="label text-cocoa">Say hello</span>
          <a href={`mailto:${site.email}`} className="w-fit text-lg underline decoration-line underline-offset-4 hover:decoration-choc">
            {site.email}
          </a>
        </div>
        {social.length > 0 && (
          <div className="flex flex-col gap-3 md:col-span-3 md:col-start-10">
            <span className="label text-cocoa">Follow</span>
            <ul className="flex flex-col gap-1.5">
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-leash">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="text-sm text-cocoa md:col-span-12 md:mt-6 md:border-t md:border-line md:pt-6">
          © {new Date().getFullYear()} Dez &amp; Duncan. Big-brand creative for the shop down the street.
        </p>
      </Container>
    </footer>
  );
}
