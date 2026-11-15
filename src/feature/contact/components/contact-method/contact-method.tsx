import { ContactData } from "../../types";

interface ContactMethodProps {
  method: ContactData;
}

export function ContactMethod(props: ContactMethodProps) {
  const { method } = props;
  const { icon, label, text, href, ariaLabel } = method;

  const inner = (
    <>
      <span className="flex w-5 shrink-0 justify-center text-faint transition-colors duration-150 group-hover:text-foreground">
        {icon}
      </span>
      <span className="w-20 shrink-0 text-sm text-faint">{label}</span>
      <span className="min-w-0 truncate text-[15px] text-foreground">{text}</span>
    </>
  );

  const rowClass = "group flex h-14 items-center gap-3";

  if (href) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        className={`${rowClass} -mx-2 rounded-lg px-2 transition-colors duration-150 hover:bg-raised focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none`}
      >
        {inner}
      </a>
    );
  }

  return <div className={rowClass}>{inner}</div>;
}
