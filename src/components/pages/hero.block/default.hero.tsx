import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";
import { CTAButton } from "@/components/ui/cta.button";

/**
 * Center aligned hero section
 *
 * @returns JSX.Element
 */
export function HeroComponent() {
  return (
    <div
      className={
        "min-h-screen bg-radial-[at_20%_25%] from bg-background via-background to-primary"
      }
    >
      {/* Wrapper */}
      <div className="container mx-auto">
        <div
          className="min-h-[60vh] flex flex-col justify-center gap-8"
          data-block="contain"
        >
          {/* Content */}
          <div className={"flex flex-col justify-center gap-8 text-start"}>
            <h1
              className={
                "text-6xl xl:text-7xl xl:max-w-5xl font-medium max-w-4xl text-foreground tracking-tight"
              }
            >
              We turn your marketing spends into measurable revenue
            </h1>
            <p className={"text-lg max-w-xl text-muted-foreground"}>
              Full-service media agency for growth-stage companies who need
              campaigns that close, not just campaigns that run.
            </p>
          </div>
          {/* end Content */}
          {/* CTA */}
          <div className="w-max">
            <CTAButton>Reach out</CTAButton>
          </div>
          {/* end CTA */}
        </div>
        {/* Metrics */}
        <Teams />
        {/* end Metrics */}
      </div>
      {/* End Wrapper */}

      {/* Videos */}
      <div>
        {/* <video
          className="h-[inherit] w-full object-cover object-top md:w-[90vw] mx-auto -mt-12 rounded-lg"
          src={"/assets/videos/16826241_1920_1080_50fps.mp4"}
          autoPlay
          muted
          loop
        /> */}
      </div>
      {/* end Videos */}
    </div>
  );
}

function Teams() {
  return (
    <div className="flex flex-col items-start gap-2 max-w-54">
      {/* Avatars */}
      <AvatarGroup className="grayscale">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage
            src="https://github.com/maxleiter.png"
            alt="@maxleiter"
          />
          <AvatarFallback>LR</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage
            src="https://github.com/evilrabbit.png"
            alt="@evilrabbit"
          />
          <AvatarFallback>ER</AvatarFallback>
        </Avatar>
        <AvatarGroupCount className="bg-background ring ring-foreground/20">
          +3
        </AvatarGroupCount>
      </AvatarGroup>
      {/* end Avatars */}
      <p className="tracking-tight font-medium leading-[1.1]">
        Meet the team members, who drive our success.
      </p>
    </div>
  );
}

export default function DefaultHeroComponent() {
  return (
    <div className="min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 h-full">
        {/*  Content */}
        <div className="space-y-16 h-full border-b place-content-center lg:pl-18 md:pl-12 sm:pl-8 pl-4">
          {/* Text Content */}
          <div className="text-start space-y-4">
            {/* Hero Description */}
            <h1 className="text-6xl text-start font-medium">
              We turn your marketing spends into measurable revenue
            </h1>
            {/* end Hero Description */}

            {/* hero Description */}
            <p className="text-muted-foreground text-lg xl:text-lg leading-normal max-w-xl">
              Full-service media agency for growth-stage companies who need
              campaigns that close, not just campaigns that run.
            </p>
            {/* end hero Description */}
          </div>
          {/* end Text content */}

          {/* Call To action */}
          <div>
            <CTAButton>Reach out</CTAButton>
          </div>
          {/* end Call to action */}
        </div>
        {/* End Content */}

        {/* Video Content */}
        <div className="h-[95vh] overflow-hidden lg:rounded-bl-none border">
          <video
            className="h-[inherit] w-full object-cover object-top"
            src={"/assets/videos/hero-influencer.mp4"}
            autoPlay
            muted
            loop
          />
        </div>
        {/* end Video Content */}
      </div>
    </div>
  );
}
