"use client";

import { AlertCircle, CheckCircle } from "lucide-react";
import { SubmitHandler, useForm } from "react-hook-form";

import { Button } from "@/components/button/button/button";
import { FormInput } from "@/components/form-input/form-input";
import { FormTextArea } from "@/components/form-text-area/form-text-area";
import { CONTACT_EMAIL } from "@/config/site";
import {
  emailValidation,
  messageValidation,
  nameValidation,
} from "@/utils/form-validation/form-validation";

import { ContactFormData } from "../../types/contact-form";
import { useContactSubmit } from "../../use-contact-submit/use-contact-submit";

export function ContactForm() {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<ContactFormData>({
    defaultValues: { email: "", name: "", message: "", website: "" },
    mode: "onBlur",
  });

  const { submitContactData, isSuccess, isSubmitting, hasError, cooldownRemaining } =
    useContactSubmit();

  const onSubmit: SubmitHandler<ContactFormData> = async (values: ContactFormData) => {
    await submitContactData(values);
  };

  return (
    <div className="flex flex-1 flex-col">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-1 flex-col gap-5">
        {isSuccess && (
          <div
            className="flex animate-rise-in items-start gap-3 rounded-lg border border-border bg-card p-4"
            role="status"
            aria-live="polite"
          >
            <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-positive" strokeWidth={1.5} />
            <div>
              <p className="text-sm font-medium text-foreground">Message sent</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Thanks for reaching out, I&apos;ll get back to you soon
              </p>
            </div>
          </div>
        )}

        {hasError && (
          <div
            className="flex animate-rise-in items-start gap-3 rounded-lg border border-destructive/30 bg-card p-4"
            role="alert"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" strokeWidth={1.5} />
            <p className="text-sm text-foreground">
              The message didn&apos;t go through. Try again, or email me at {CONTACT_EMAIL}.
            </p>
          </div>
        )}

        <FormInput
          type="text"
          id="name"
          label="Name"
          autoComplete="name"
          autoCapitalize="words"
          error={errors.name?.message}
          {...register("name", nameValidation)}
        />
        <FormInput
          type="email"
          id="email"
          label="Email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email", emailValidation)}
        />

        <div className="flex flex-1 flex-col [&_textarea]:flex-1 [&_textarea]:resize-none [&>div]:flex-1 [&>div>div]:flex-1">
          <FormTextArea
            id="message"
            label="Message"
            rows={5}
            error={errors.message?.message}
            {...register("message", messageValidation)}
          />
        </div>

        {/* Honeypot: off-screen and skipped by keyboard and screen readers, so only bots fill it in. */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
          <label htmlFor="website">Website</label>
          <input
            type="text"
            id="website"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <Button type="submit" isFullWidth isLoading={isSubmitting} disabled={cooldownRemaining > 0}>
          {isSubmitting
            ? "Sending"
            : cooldownRemaining > 0
              ? `Try again in ${cooldownRemaining}s`
              : "Send message"}
        </Button>
      </form>
    </div>
  );
}
