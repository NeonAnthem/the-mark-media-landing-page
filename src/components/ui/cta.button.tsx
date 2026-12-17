"use client";

import { cn } from "@/lib/utils";
import { contactFormOpen } from "@/store/contact-store";
import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";
import { cva, VariantProps } from "class-variance-authority";
import { useSetAtom } from "jotai";
import { motion } from "motion/react";
import { PropsWithChildren } from "react";

const ctaButtonVariants = cva("flex items-center font-medium", {
  variants: {
    variant: {
      default: "text-foreground",
      primary: "",
    },
    mode: {
      default: "rounded-sm",
      rounded: "rounded-full [&>span]:rounded-full pl-3!",
    },
    size: {
      base: "text-xl",
      small: "",
    },
  },
  defaultVariants: {
    variant: "primary",
    mode: "default",
    size: "base",
  },
});

export function CTAButton({
  children,
  className,
  variant,
  mode,
  size,
  iconMode = "plain",
  href,
}: PropsWithChildren & {
  className?: string;
  iconMode?: "plain" | "tiled";
  href?: string;
} & VariantProps<typeof ctaButtonVariants>) {
  const setIsOpen = useSetAtom(contactFormOpen);

  const arrowTransition = {
    type: "spring",
    stiffness: 500,
    damping: 32,
    mass: 0.6,
  } as const;

  return (
    <motion.button
      className={cn(
        "h-11 cursor-pointer",
        ctaButtonVariants({ variant, mode, size }),
        className,
      )}
      onClick={() => setIsOpen(true)}
      initial={"initial"}
      whileHover={"animate"}
    >
      {/* Pre Arrow */}
      <motion.div
        className={
          "bg-primary text-primary-foreground *:size-5 rounded-full flex items-center justify-center shrink-0"
        }
        variants={{
          initial: { scale: 0.4, width: "0px", height: "44px", opacity: 0 },
          animate: { opacity: 1, scale: 1, width: "44px", height: "44px" },
        }}
        transition={arrowTransition}
      >
        <IconArrowUpRight />
      </motion.div>

      {/* end Pre Arrow */}

      {/* Content children */}
      <div
        className={
          "bg-primary text-primary-foreground tracking-tight rounded-full px-4 py-1.5 h-11 flex items-center justify-center"
        }
      >
        {children}
      </div>
      {/* end Content children */}

      {/* Post Arrow */}
      <motion.div
        className={
          "bg-primary text-primary-foreground *:size-5 rounded-full flex items-center justify-center shrink-0"
        }
        variants={{
          initial: { opacity: 1, scale: 1, width: "44px", height: "44px" },
          animate: { scale: 0.4, width: "0px", height: "44px", opacity: 0 },
        }}
        transition={arrowTransition}
      >
        <IconArrowRight />
      </motion.div>
      {/* end Post Arrow */}
    </motion.button>
  );
}
