import ContactFormDialog from "@/components/dialog/contact-form";
import NavigationBar from "@/components/features/navigation/components/bar.navigation";
import NavigationProvider from "@/components/features/navigation/providers/index.provider";
import LenisProvider from "@/components/provider/lenis-provider";
import Footer from "@/components/templates/footer/footer";
import { NavbarProvider } from "@/components/ui/nav-items";
import { primaryFont } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { PostHogProvider } from "@/providers/posthog.provider";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Mark Media - Elevate Your Brand with Strategic Digital Marketing",
  description:
    "The Mark Media is your strategic growth partner, specializing in digital marketing solutions that drive results. We help businesses of all sizes elevate their brand, engage their audience, and achieve their marketing goals through innovative strategies and data-driven insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", primaryFont.className)}>
      <body className={cn("font-sans", `antialiased`)}>
        <PostHogProvider>
          <LenisProvider>
            <NavigationProvider>
              <NavbarProvider
                initState={{
                  isDark: false,
                  isOpen: false,
                  items: [],
                  activeChild: undefined,
                }}
              >
                <NavigationBar />
                <main className="**:data-[block=contain]:px-4 sm:**:data-[block=contain]:px-0 sm:**:data-[block=contain]:container sm:**:[data-block=contain]:mx-auto selection:bg-primary">
                  {children}
                </main>
                <Footer />
                <ContactFormDialog />
              </NavbarProvider>
            </NavigationProvider>
          </LenisProvider>
          <SpeedInsights />
        </PostHogProvider>
      </body>
    </html>
  );
}
