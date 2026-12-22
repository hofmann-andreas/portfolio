import clsx from "clsx";
import { TextareaHTMLAttributes } from "react";

import { FormFieldWrapper } from "../form-field-wrapper/form-field-wrapper";

interface FormTextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label?: string;
  error?: string;
  /** Shows how much is written, in a row below the text but inside the box. */
  counter?: { length: number; min: number; max: number };
}

export function FormTextArea(props: FormTextAreaProps) {
  const { label, error, counter, ...rest } = props;
  const counterId = `${rest.id}-counter`;

  return (
    <FormFieldWrapper error={error} label={label} id={rest.id}>
      {/* The box carries the border, so scrolled text never runs underneath the counter. */}
      <div
        className={clsx(
          "flex flex-col rounded-lg border bg-card transition-colors duration-150 focus-within:ring-2 dark:bg-raised",
          {
            "border-destructive focus-within:ring-destructive/40": error,
            "border-border-strong focus-within:border-primary-ink focus-within:ring-primary-ink/40":
              !error,
          }
        )}
      >
        <textarea
          {...rest}
          aria-invalid={error ? true : undefined}
          aria-describedby={clsx(error && `${rest.id}-error`, counter && counterId) || undefined}
          className="w-full rounded-lg bg-transparent px-3 pt-3 pb-1 text-[16px] text-foreground placeholder:text-faint focus:outline-none"
        />
        {counter && (
          <p
            id={counterId}
            className="flex justify-between gap-4 px-3 pb-2 text-xs text-faint tabular-nums"
          >
            <span>{counter.length < counter.min && `At least ${counter.min} characters`}</span>
            <span
              className={clsx({
                "text-destructive": counter.length > counter.max,
                "text-foreground":
                  counter.length > counter.max * 0.9 && counter.length <= counter.max,
              })}
            >
              {counter.length} / {counter.max}
            </span>
          </p>
        )}
      </div>
    </FormFieldWrapper>
  );
}
