import { cva, type VariantProps } from "class-variance-authority";
import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
const variants = cva("inline-flex items-center justify-center rounded-full font-semibold transition focus:outline-none focus:ring-2 focus:ring-creek focus:ring-offset-2 disabled:opacity-50", { variants: { variant: { primary: "bg-creek px-5 py-3 text-white hover:bg-ink", outline: "border border-creek px-5 py-3 text-creek hover:bg-creek hover:text-white", ghost: "px-3 py-2 hover:bg-white/10" }, size: { default: "text-sm", sm: "px-4 py-2 text-sm" } }, defaultVariants: { variant: "primary", size: "default" } });
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof variants> {}
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => <button ref={ref} className={cn(variants({ variant, size }), className)} {...props} />);
Button.displayName = "Button";
