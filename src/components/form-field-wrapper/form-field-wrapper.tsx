import { AlertCircle } from "lucide-react";
import { ReactNode } from "react";

export interface FormFieldWrapperProps {
  children: ReactNode;
  label?: string;
  error?: string;
  id?: string;
}

export function FormFieldWrapper(props: FormFieldWrapperProps) {
  const { children, label, error, id } = props;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm text-muted-foreground">
        {label}
      </label>

      <div className="flex flex-col gap-1">
        {children}

        {error && (
          <p
            id={id ? `${id}-error` : undefined}
            className="flex items-center gap-2 text-sm text-destructive"
            role="alert"
            aria-live="polite"
          >
            <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
