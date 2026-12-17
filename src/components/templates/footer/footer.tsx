import { FOOTER_LINK_COLUMNS } from "@/data/static/footer.data";
import { cacheLifeFor } from "@/utils/cache-profile";
import { IconBrandInstagram, IconBrandLinkedin } from "@tabler/icons-react";
import Link from "next/link";
import { JSX } from "react";
import LogoLettermark from "../../../../public/assets/tmm-logo-lettermark";
import { FooterCTA } from "./footer-cta";

export const SOCIALS_TOKEN: {
  label: string;
  icon: JSX.Element;
  href: string;
}[] = [
  {
    label: "Linkedin",
    href: "https://www.linkedin.com/company/the-mark-media/",
    icon: <IconBrandLinkedin />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/the.markmedia/",
    icon: <IconBrandInstagram />,
  },
];

/**
 * The copyright year. Reading the clock is non-deterministic, so under Cache
 * Components it has to be handled explicitly or the page can't prerender.
 * Caching it (rather than deferring to request time via `connection()`) keeps
 * the footer in the static shell; `days` means it rolls over on Jan 1 without
 * making every page dynamic.
 */
export async function CopyrightYear() {
  "use cache";
  cacheLifeFor("days");
  return <>{new Date().getFullYear()}</>;
}

function BrandMark({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Link href="/" aria-label="Neon Anthem" className="inline-flex">
        <LogoLettermark className="h-5 w-auto fill-foreground" />
      </Link>
      <p className="mt-3 text-sm text-muted-foreground">
        © <CopyrightYear /> The Mark Media.
      </p>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="dark w-full border-t border-border bg-background text-foreground px-2">
      <FooterCTA />
      <div className="bg-accent-foreground/5 px-4 py-10 sm:px-6 lg:px-8 rounded-3xl">
        {/* Link columns */}
        <div className="mb-10 grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-5">
          <BrandMark className="col-span-full hidden lg:col-span-1 lg:block" />

          {FOOTER_LINK_COLUMNS.map((column) => (
            <div key={column.id}>
              <h3 className="text-xs font-semibold uppercase text-foreground">
                {column.heading}
              </h3>
              <ul className="mt-3 grid gap-3">
                {column.links.map((link, index) => (
                  <li key={link.href + index}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* End link columns */}

        {/* Bottom utility bar */}
        {/* <div className="mt-5 border-t border-border pt-5 sm:flex sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              {FOOTER_BOTTOM_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <BrandMark className="mt-3 sm:hidden" />
          </div>

          <div className="mt-4 flex items-center gap-3 *:[&>svg]:size-4 sm:mt-0">
            {SOCIALS_TOKEN.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                aria-label={social.label}
                className="inline-block text-muted-foreground transition-colors hover:text-foreground"
              >
                {social.icon}
              </Link>
            ))}
          </div>
        </div> */}
        {/* End bottom utility bar */}
      </div>
      {/* Neon Anthem Footer Bleed logo */}
      <div className="container relative mx-auto overflow-hidden pt-8">
        {/* Defines the gradient referenced by the logo's fill below; the svg itself renders nothing */}
        <svg
          width="0"
          height="0"
          className="absolute"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient
              id="footer-logo-gradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="var(--foreground)" stopOpacity="0" />
              <stop
                offset="55%"
                stopColor="var(--foreground)"
                stopOpacity="0.04"
              />
              <stop
                offset="82%"
                stopColor="var(--foreground)"
                stopOpacity="0.28"
              />
              <stop
                offset="100%"
                stopColor="var(--foreground)"
                stopOpacity="0.65"
              />
            </linearGradient>
          </defs>
        </svg>
        <LogoLettermark
          // className={"h-auto w-full *:fill-[url(#footer-logo-gradient)]"}
          className={"h-auto w-full *:fill-white/80"}
        />
      </div>
      {/* end Neon Anthem Footer Bleed Logo */}
    </footer>
  );
}
