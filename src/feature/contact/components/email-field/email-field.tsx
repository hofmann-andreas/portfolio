"use client";

import clsx from "clsx";
import { KeyboardEvent, useState } from "react";
import { UseFormRegisterReturn } from "react-hook-form";

import { FormInput } from "@/components/form-input/form-input";

import { correctEmail, isMistypedEmail, suggestEmails } from "../../util/email-domains";

interface EmailFieldProps {
  registration: UseFormRegisterReturn<"email">;
  value: string;
  error?: string;
  onPick: (email: string) => void;
}

const LIST_ID = "email-suggestions";
const optionId = (index: number) => `${LIST_ID}-${index}`;

/** Email input that completes common domains after the @. Any other domain stays allowed. */
export function EmailField({ registration, value, error, onPick }: EmailFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const suggestions = suggestEmails(value);
  const isListShown = isOpen && suggestions.length > 0;
  // Not while the list is open: "gmail.co" is on its way to gmail.com until they move on.
  const canCorrect = suggestions.length === 0 || isMistypedEmail(value);
  const correction = !isListShown && canCorrect ? correctEmail(value) : null;

  const close = () => {
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const pick = (email: string) => {
    onPick(email);
    close();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!isListShown) return;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const last = suggestions.length - 1;
      setActiveIndex((index) =>
        event.key === "ArrowDown" ? (index >= last ? 0 : index + 1) : index <= 0 ? last : index - 1
      );
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      pick(suggestions[activeIndex]);
    } else if (event.key === "Escape") {
      close();
    }
  };

  return (
    <div className="relative">
      <FormInput
        type="email"
        id="email"
        label="Email"
        autoComplete="email"
        placeholder="you@example.com"
        error={error}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={isListShown}
        aria-controls={LIST_ID}
        aria-activedescendant={isListShown && activeIndex >= 0 ? optionId(activeIndex) : undefined}
        onKeyDown={onKeyDown}
        {...registration}
        onChange={(event) => {
          // Autofill can change this field while another one has focus.
          setIsOpen(event.target === document.activeElement);
          setActiveIndex(-1);
          return registration.onChange(event);
        }}
        onBlur={(event) => {
          close();
          return registration.onBlur(event);
        }}
      />

      {/* top-19: right below the input, above any error text. */}
      <ul
        id={LIST_ID}
        role="listbox"
        aria-label="Email suggestions"
        hidden={!isListShown}
        className="absolute inset-x-0 top-19 z-10 animate-menu-in rounded-lg border border-border-strong bg-card p-1 shadow-lg dark:bg-raised"
      >
        {suggestions.map((email, index) => {
          const at = email.indexOf("@");
          return (
            <li
              key={email}
              id={optionId(index)}
              role="option"
              aria-selected={index === activeIndex}
              // Keeps focus in the input, whose blur would close the list before the click.
              onPointerDown={(event) => event.preventDefault()}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => pick(email)}
              className={clsx(
                "flex h-10 cursor-pointer items-center rounded-md px-2 text-[15px] hover:bg-foreground/8",
                index === activeIndex && "bg-foreground/8"
              )}
            >
              <span className="min-w-0 truncate text-faint">{email.slice(0, at)}</span>
              <span className="shrink-0">{email.slice(at)}</span>
            </li>
          );
        })}
      </ul>

      <div role="status">
        {correction && (
          <button
            type="button"
            onClick={() => pick(correction)}
            className="mt-1 cursor-pointer rounded-sm text-left text-sm wrap-anywhere text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary-ink focus-visible:outline-none"
          >
            Did you mean{" "}
            <span className="text-primary-ink underline underline-offset-4">
              {correction.slice(correction.indexOf("@") + 1)}
            </span>
            ?
          </button>
        )}
      </div>
    </div>
  );
}
