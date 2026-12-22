import clsx from "clsx";
import { InputHTMLAttributes } from "react";

import { FormFieldWrapper } from "../form-field-wrapper/form-field-wrapper";

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label?: string;
  error?: string;
}

export function FormInput(props: FormInputProps) {
  const { label, error, ...rest } = props;
  return (
    <FormFieldWrapper error={error} label={label} id={rest.id}>
      <input
        {...rest}
        aria-invalid={error ? true : undefined}
        aria-describedby={error && rest.id ? `${rest.id}-error` : undefined}
        className={clsx(
          "h-11 w-full resize-none rounded-lg border bg-card px-3 text-[16px] text-foreground transition-colors duration-150 placeholder:text-faint focus:ring-2 focus:outline-none dark:bg-raised",
          // Browsers tint autofilled fields and don't allow another background, which hid the
          // text in dark mode. An inset shadow covers the tint and still leaves the focus ring.
          "autofill:bg-clip-padding autofill:inset-shadow-[0_0_0_100px_var(--color-card)] autofill:[-webkit-text-fill-color:var(--color-foreground)] dark:autofill:inset-shadow-[0_0_0_100px_var(--color-raised)]",
          {
            "border-destructive focus:ring-destructive/40": error,
            "border-border-strong focus:border-primary-ink focus:ring-primary-ink/40": !error,
          }
        )}
      />
    </FormFieldWrapper>
  );
}
