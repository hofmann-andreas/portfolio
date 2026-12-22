"use client";

import clsx from "clsx";
import { AlertCircle } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { SubmitHandler, useForm, useWatch } from "react-hook-form";

import { Button } from "@/components/button/button/button";
import { FormInput } from "@/components/form-input/form-input";
import { FormTextArea } from "@/components/form-text-area/form-text-area";
import { usePassTilt } from "@/components/pass/use-pass-tilt";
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
import { SentMessage, SentPass } from "../sent-pass/sent-pass";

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

  // `sent` stays filled while the card turns back, so its text doesn't vanish mid-turn.
  const [sent, setSent] = useState<SentMessage>({
    name: "",
    email: "",
    message: "",
    time: "00:00",
  });
  const [isTurned, setIsTurned] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  usePassTilt(stageRef, tiltRef, isTurned);

  const onSubmit: SubmitHandler<ContactFormData> = async (values) => {
    if (!(await submitContactData(values))) return;
    setSent({
      name: values.name.trim(),
      email: values.email,
      message: values.message.trim(),
      time: new Date().toLocaleTimeString("de-CH", { hour: "2-digit", minute: "2-digit" }),
    });
    setIsTurned(true);
    reset();
  };

  const writeAnother = () => {
    // Rendered right away: the field can't take focus while the form is still inert.
    flushSync(() => setIsTurned(false));
    setFocus("name");
  };

  return (
    <div ref={stageRef} className="flex flex-1 flex-col perspective-distant">
      <div ref={tiltRef} className="pass-tilt turn-tilt flex flex-1 flex-col transform-3d">
        <div
          className={clsx(
            "turn-card relative flex flex-1 flex-col",
            isTurned && "turn-card-turned"
          )}
        >
          <form
            onSubmit={handleSubmit(onSubmit)}
            inert={isTurned}
            className="turn-card-front flex flex-1 flex-col gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              <FormInput
                type="text"
                id="name"
                label="Name"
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
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-destructive"
                  strokeWidth={1.5}
                />
                <p className="text-sm text-foreground">
                  The message didn&apos;t go through. Try again, or email me at {CONTACT_EMAIL}.
                </p>
              </div>
            )}

            <Button
              type="submit"
              isFullWidth
              isLoading={isSubmitting}
              disabled={cooldownRemaining > 0}
            >
              {isSubmitting
                ? "Sending"
                : cooldownRemaining > 0
                  ? `You can write again in ${cooldownRemaining}s`
                  : "Send message"}
            </Button>
          </form>
          <SentPass
            sent={sent}
            isShown={isTurned}
            cooldownRemaining={cooldownRemaining}
            onWriteAnother={writeAnother}
          />
        </div>
      </div>
    </div>
  );
}
