import { ContactData } from "../../types/contact";

interface ContactMethodProps {
  method: ContactData;
}

export function ContactMethod(props: ContactMethodProps) {
  const { method } = props;
  const { icon, label, text, href, ariaLabel } = method;

  const inner = (
    <>
      <span className="flex w-5 shrink-0 justify-center text-faint transition-colors duration-150 group-hover:text-foreground group-active:text-foreground">
        {icon}
      </span>
      {/* Visual label only where the row has room; the icon carries it on phones and in the narrow two-column range. */}
      <span className="w-20 shrink-0 text-sm text-faint max-sm:sr-only md:max-lg:sr-only">
        {label}
      </span>
      <span className="min-w-0 truncate text-[15px] text-foreground">{text}</span>
    </>
  );

  const rowClass = "group flex h-14 items-center gap-3";

  if (href) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        className={`${rowClass} -mx-2 rounded-lg px-2 transition-colors duration-150 hover:bg-raised focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none active:bg-raised`}
      >
        {inner}
      </a>
    );
  }

  return <div className={rowClass}>{inner}</div>;
}
