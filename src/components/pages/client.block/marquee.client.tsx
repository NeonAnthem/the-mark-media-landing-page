import { Marquee } from "@/components/ui/marque";
import { CLIENTLOGOS, IClientLogo } from "@/data/clients.data";
import Image from "next/image";

export function ClientMarquee() {
  return (
    <div className="py-0">
      <div className="flex items-center">
        <div className="shrink-0 px-6 py-4 border-r border-[#5a5a5a]">
          <p className="text-foreground font-grotesk font-medium text-sm leading-snug whitespace-nowrap">
            40+ Brands.
            <br />
            One Standard.
          </p>
        </div>
        <div className="flex-1 overflow-hidden bg-linear-90 from-[#5a5a5a]/10 to-background">
          <Marquee className="[--duration:30s]" reverse>
            {CLIENTLOGOS?.map((logo) => {
              return <Logo key={logo.src} {...logo} />;
            })}
            {/* {brands.map((brand) => (
                <span
                  key={brand}
                  className="text-[#5a5a5a] font-grotesk font-medium text-base px-6 whitespace-nowrap"
                >
                  {brand}
                </span>
              ))} */}
          </Marquee>
        </div>
      </div>
    </div>
  );
}

function Logo({ src, alt, opacity, size }: IClientLogo) {
  return (
    <div className="px-12 w-56 h-14 flex items-center justify-center">
      <Image
        src={src}
        alt={alt}
        width={400}
        height={400}
        style={{
          opacity: opacity ?? 0.55,
          width: `${size || "6rem"}`,
          // height: `${size || "6rem"}`,
        }}
        className="object-contain hover:grayscale-0 hover:opacity-100 transition-all duration-300"
      />
    </div>
  );
}
