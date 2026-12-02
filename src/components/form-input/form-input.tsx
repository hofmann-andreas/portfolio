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
          "h-11 w-full resize-none rounded-lg border bg-card px-3 text-[15px] text-foreground transition-colors duration-150 placeholder:text-faint focus:ring-2 focus:outline-none dark:bg-raised",
          {
            "border-destructive focus:ring-destructive/40": error,
            "border-border-strong focus:border-primary-ink focus:ring-primary-ink/40": !error,
          }
        )}
      />
    </FormFieldWrapper>
  );
}
