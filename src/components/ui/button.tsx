import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-sm font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        default: "",
        outline: "",
        solid: "",
      },
      bgColor: {
        primary: "",
        secondary: "",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
        xl: "h-14 px-8 text-lg",
      },
      iconPosition: {
        left: "flex-row [&>svg]:group-hover:translate-x-1 [&>svg]:transition-transform [&>svg]:duration-300",
        right: "flex-row [&>svg]:group-hover:translate-x-1 [&>svg]:transition-transform [&>svg]:duration-300",
        only: "p-0",
      },
      width: {
        auto: "w-auto",
        full: "w-full",
        icon: "w-10 h-10",
      },
    },

    compoundVariants: [
      {
        variant: "outline",
        bgColor: "primary",
        class: "border-primary border-2 text-foreground hover:bg-primary font-semibold hover:text-white transition-all duration-300 group",
      },
      {
        variant: "outline",
        bgColor: "secondary",
        class: "border-foreground border-2 text-[#1F2937] hover:bg-foreground font-semibold hover:text-secondary transition-all duration-300 group",
      },
      {
        variant: "solid",
        bgColor: "primary",
        class: "border-primary border-2 text-white bg-primary hover:bg-white font-semibold hover:text-primary transition-all duration-300 group",
      },
      {
        variant: "solid",
        bgColor: "secondary",
        class: "bg-foreground border-2 border-foreground text-white hover:bg-white font-semibold hover:text-foreground transition-all duration-300 group",
      },
      {
        iconPosition: "only",
        size: "sm",
        className: "w-8 h-8",
      },
      {
        iconPosition: "only",
        size: "lg",
        className: "w-12 h-12",
      },
      {
        iconPosition: "only",
        size: "xl",
        className: "w-14 h-14",
      },
    ],

    defaultVariants: {
      variant: "solid",
      bgColor: "primary",
      size: "md",
      iconPosition: "left",
      width: "auto",
    },
  }
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;

interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonVariants>, ButtonVariants { }

function Button({
  className,
  variant,
  bgColor,
  size,
  iconPosition,
  width,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, bgColor, size, iconPosition, width, className }))}
      {...props}
    />
  );
}

export { Button };
