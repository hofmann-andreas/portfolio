"use client";

import { AlertCircle, Check } from "lucide-react";
import { useState } from "react";
import { SubmitHandler, useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/button/button/button";
import { FormInput } from "@/components/form-input/form-input";
import { FormTextArea } from "@/components/form-text-area/form-text-area";
import { CONTACT_EMAIL } from "@/config/site";
import {
  emailValidation,
  MESSAGE_LENGTH,
  messageValidation,
  nameValidation,
} from "@/utils/form-validation/form-validation";

import { ContactFormData } from "../../types/contact-form";
import { useContactSubmit } from "../../use-contact-submit/use-contact-submit";
import { EmailField } from "../email-field/email-field";

export function ContactForm() {
  const {
    control,
    handleSubmit,
    register,
    reset,
    setFocus,
    setValue,
    formState: { errors },
  } = useForm<ContactFormData>({
    defaultValues: { email: "", name: "", message: "", subject: "" },
    // Not "onBlur": a fixed error would only clear on the tap on Send, which moves the
    // button away mid-tap on phones and swallows the click.
    mode: "onTouched",
  });
  const [email, message] = useWatch({ control, name: ["email", "message"] });

  const { submitContactData, isSubmitting, hasError, cooldownRemaining } = useContactSubmit();

  const [sentTo, setSentTo] = useState<string | null>(null);

  const onSubmit: SubmitHandler<ContactFormData> = async (values) => {
    if (!(await submitContactData(values))) return;
    setSentTo(values.email);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      // The mailbox next to the form takes the letter in while this is set.
      data-delivered={sentTo && !message ? "" : undefined}
      className="relative flex min-w-0 flex-1 flex-col gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
        <FormInput
          type="text"
          id="name"
          label="Name"
          placeholder="Your name"
          autoComplete="name"
          autoCapitalize="words"
          error={errors.name?.message}
          {...register("name", nameValidation)}
        />
        <EmailField
          registration={register("email", emailValidation)}
          value={email}
          error={errors.email?.message}
          onPick={(value) => {
            setValue("email", value, { shouldValidate: true, shouldDirty: true });
            setFocus("email");
          }}
        />
      </div>

      <div className="flex flex-1 flex-col [&_textarea]:flex-1 [&_textarea]:resize-none [&>div]:flex-1 [&>div>div]:flex-1 [&>div>div>div]:flex-1">
        <FormTextArea
          id="message"
          label="Message"
          rows={5}
          placeholder="What is it about, and when would it start?"
          error={errors.message?.message}
          counter={{ length: message.length, ...MESSAGE_LENGTH }}
          {...register("message", messageValidation)}
        />
      </div>

      {/*
            Honeypot: invisible and skipped by keyboard and screen readers, so only bots fill it in.
            readOnly, and not named after anything in an address book: browser autofill once put
            the company name in here, and the server then drops the message as spam.
          */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="subject">Subject</label>
        <input
          type="text"
          id="subject"
          readOnly
          tabIndex={-1}
          autoComplete="off"
          {...register("subject")}
        />
      </div>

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

      {/* Always in the page, because a live region added together with its text may stay silent. */}
      <div role="status" className="empty:-mt-5">
        {sentTo && !hasError && (
          <p className="flex animate-rise-in items-start gap-3 rounded-lg border border-positive/40 p-4 text-sm text-foreground">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-positive" strokeWidth={2} />
            <span className="min-w-0 wrap-anywhere">
              Message sent, thank you. I&apos;ll reply to {sentTo}.
            </span>
          </p>
        )}
      </div>

      <Button type="submit" isFullWidth isLoading={isSubmitting} disabled={cooldownRemaining > 0}>
        {isSubmitting
          ? "Sending"
          : cooldownRemaining > 0
            ? `You can write again in ${cooldownRemaining}s`
            : "Send message"}
      </Button>
    </form>
  );
}
