
import type { HTMLAttributes } from "react";

/* ==========================================
   GLASS UI COMPONENT
   ==========================================

   Reusable Glassmorphism component.
   Inspired by the premium glass effect
   used in Header navigation.

   ==========================================
   PROPS
   ==========================================

   intensity:
   - subtle  : Transparent glass
   - normal  : Standard glass (default)
   - strong  : Strong glass effect

   rounded:
   - lg
   - xl
   - 2xl
   - 3xl
   - full

   hover:
   - true  : Enable hover animation
   - false : Disable hover animation

   className:
   - Custom Tailwind CSS classes

   ==========================================
   USAGE GUIDE
   ==========================================

   Import:
   import Glass from "@/components/ui/Glass";

   1. BASIC GLASS
   <Glass className="p-6">
     <h2 className="text-white">Hello World</h2>
   </Glass>

   2. SUBTLE GLASS
   <Glass intensity="subtle" className="p-5">
     Content
   </Glass>

   3. STRONG GLASS
   <Glass intensity="strong" className="p-8">
     Content
   </Glass>

   4. GLASS WITH HOVER
   <Glass hover className="p-6 cursor-pointer">
     Hover me
   </Glass>

   5. CUSTOM ROUNDED
   <Glass rounded="full" className="px-6 py-3">
     Content
   </Glass>

   6. GLASS CARD
   <Glass
     intensity="normal"
     rounded="2xl"
     hover
     className="p-6"
   >
     <h2 className="text-xl font-semibold text-white">
       Premium Card
     </h2>
     <p className="mt-2 text-zinc-400">
       Glassmorphism design.
     </p>
   </Glass>

   7. GLASS CONTAINER
   <Glass
     intensity="strong"
     rounded="3xl"
     className="p-8 w-full"
   >
     Container content
   </Glass>

   ========================================== */

type GlassProps = HTMLAttributes<HTMLDivElement> & {
  intensity?: "subtle" | "normal" | "strong";
  rounded?: "lg" | "xl" | "2xl" | "3xl" | "full";
  hover?: boolean;
};

const intensityStyles = {
  subtle:
    "bg-white/[0.035] border-white/[0.08] backdrop-blur-xl",

  normal:
    "bg-white/[0.055] border-white/[0.12] backdrop-blur-2xl",

  strong:
    "bg-white/[0.09] border-white/[0.18] backdrop-blur-3xl",
};

const roundedStyles = {
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
  full: "rounded-full",
};

export default function Glass({
  children,
  intensity = "normal",
  rounded = "2xl",
  hover = false,
  className = "",
  ...props
}: GlassProps) {
  return (
    <div
      className={`
        relative
        border
        shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_8px_30px_rgba(0,0,0,0.15)]
        transition-all duration-300
        ${intensityStyles[intensity]}
        ${roundedStyles[rounded]}
        ${
          hover
            ? "hover:bg-white/[0.09] hover:border-white/20 hover:-translate-y-0.5"
            : ""
        }
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
