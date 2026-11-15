import clsx from "clsx";

export const buttonVariants = ["primary", "secondary", "text"] as const;
export type ButtonVariant = (typeof buttonVariants)[number];

interface ButtonBaseClassnamesProps {
  isFullWidth?: boolean;
  hasMinWidthFromMD?: boolean;
}

export function getButtonBaseClassnames({
  isFullWidth,
  hasMinWidthFromMD,
}: ButtonBaseClassnamesProps) {
  return clsx(
    "cursor-pointer items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:ring-offset-2 focus-visible:ring-offset-app",
    {
      "w-full": isFullWidth,
      "md:w-min": hasMinWidthFromMD,
    }
  );
}

interface ButtonVariantClassesProps {
  variant: ButtonVariant;
}

const solid =
  "inline-flex h-11 gap-2 rounded-lg px-5 text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

export function getButtonVariantClasses({ variant }: ButtonVariantClassesProps) {
  const buttonVariants: Record<ButtonVariant, string> = {
    primary: clsx(
      solid,
      "bg-primary text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] hover:bg-primary/90"
    ),
    secondary: clsx(
      solid,
      "border border-border-strong bg-card text-foreground hover:border-foreground/30 hover:bg-raised"
    ),
    text: "transition-colors duration-150 ease-out hover:text-foreground",
  };

  return buttonVariants[variant];
}
