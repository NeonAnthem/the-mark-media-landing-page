import { Button } from "@/components/ui/button";
import { FOOTER_BOTTOM_LINKS } from "@/data/static/footer.data";
import { cn } from "@/lib/utils";
import { IconArrowUpRight } from "@tabler/icons-react";
import Link from "next/link";
import { PropsWithChildren } from "react";
import { CopyrightYear, SOCIALS_TOKEN } from "./footer";

export function FooterCTA() {
  return (
    <div className="bg-background dark w-full">
      {/* Grid */}
      <div className={"flex flex-col md:flex-row *:w-full gap-2 my-2"}>
        {/* Block 1 */}
        <GridBlockOneComponent />
        {/* end Block 1 */}

        {/* Block 2 */}
        <GridBlockTwoComponent />
        {/* end Block 2 */}
      </div>
      {/* end Grid */}
    </div>
  );
}

function GridBlockComponent({
  children,
  className,
}: PropsWithChildren & { className?: string }) {
  return (
    <div
      className={cn(
        "bg-accent-foreground/5 min-h-120 p-2 rounded-3xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

function GridBlockOneComponent() {
  return (
    <GridBlockComponent className={"flex flex-col justify-between"}>
      <div className={"space-y-12"}>
        {/* Badge */}
        <div className="py-8">
          <Button size={"lg"} className={"rounded-full"}>
            Let&apos;s chat
          </Button>
        </div>
        {/* end Badge */}

        {/* CTA */}
        <div className="flex flex-col">
          <p className={"text-foreground-muted"}>Reach out on</p>
          <h3 className="text-foreground text-xl md:text-2xl lg:text-3xl xl:text-5xl hover:text-accent-foreground transition-all ease-in-out duration-75 w-max">
            <Link href="mailto:sales@themarkmedia.com">
              sales@themarkmedia.com
            </Link>
          </h3>
        </div>
        {/* end CTA */}
      </div>

      <div
        className={
          "w-full flex flex-col md:flex-row justify-between items-center"
        }
      >
        {/* Content */}
        <p className="text-sm text-muted-foreground px-2">
          Marketing for the modern business.
        </p>
        {/* end Content */}

        {/*  */}
        <div className={"flex flex-wrap gap-1.5 items-center"}>
          {SOCIALS_TOKEN?.map((social) => {
            return (
              <Link
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent-foreground/15 rounded-full p-2 h-max"
              >
                <div key={social.href} className={"[&>svg]:size-5"}>
                  {social.icon}
                </div>
              </Link>
            );
          })}
        </div>
        {/* end  */}
      </div>
    </GridBlockComponent>
  );
}

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/explore" },
  { label: "Blogs", href: "/blogs" },
  { label: "How we work", href: "/approach" },
  { label: "Services", href: "/services" },
];

function GridBlockTwoComponent() {
  return (
    <GridBlockComponent
      className={
        "flex flex-col space-y-6 px-5 divide-y divide-accent-foreground/30"
      }
    >
      <div className={"space-y-6 pt-3 pb-6"}>
        <p className="text-sm text-muted-foreground uppercase">
          Know about us • <CopyrightYear />
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {QUICK_LINKS?.map((l) => {
            return (
              <Link href={l.href} key={l.href} className={"w-max"}>
                <p className="text-3xl font-medium hover:text-foreground-muted">
                  {l.label}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
      {/*  */}
      <div className={"space-y-6 pt-3 pb-6"}>
        {/* Text Content */}
        <div>
          <p className="text-sm font-medium">Your Marketing Partner</p>
          <p className={"text-sm font-medium text-muted-foreground"}>
            Get to know how The Mark Media can help your business
          </p>
        </div>
        {/* end Text Content */}
        {/* CTA */}
        <div className={""}>
          <Link href="/contact" className={""}>
            <div className="flex flex-row gap-2 items-center justify-between max-w-100 bg-accent-foreground/6 px-2 py-2 pl-4 rounded-xl">
              <p className={"font-medium"}>
                Let&apos;s talk about your marketing needs
              </p>
              <div className="[&>svg]:size-4 bg-accent-foreground/10 rounded-lg p-2">
                <IconArrowUpRight />
              </div>
            </div>
          </Link>
        </div>
        {/* end CTA */}
      </div>
      {/*  */}
      <div
        className={
          "min-h-7 flex flex-col lg:flex-row items-center space-x-8 px-2"
        }
      >
        <p className="text-sm text-muted-foreground">
          © {<CopyrightYear />}{" "}
          <span className="text-foreground">The Mark Media</span>{" "}
          <span className="font-medium">All rights reserved</span>
        </p>
        {/* Legal Links */}
        <div className="flex flex-wrap gap-1.5 items-center">
          {FOOTER_BOTTOM_LINKS?.map((l) => {
            return (
              <Link href={l.href} key={l.href}>
                <div className="text-sm px-2.5 font-medium text-foreground-muted hover:text-foreground transition-all ease-in-out duration-75">
                  {l.label}
                </div>
              </Link>
            );
          })}
        </div>
        {/* end Legal Links */}
      </div>
      {/*  */}
    </GridBlockComponent>
  );
}
