// Adapted from shadcn/ui (new-york-v4). Styles live in globals.css.
import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva("", {
  variants: {
    variant: {
      default: "btn pri",
      outline: "btn ghost",
      ghost: "iconButton",
    },
  },
});

export function Button({
  variant = "default",
  className,
  asChild = false,
  ...props
}: ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      className={buttonVariants({ variant, className })}
      {...props}
    />
  );
}
