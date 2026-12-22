"use client";

import { useState } from "react";

import { fetchSubmitContactData } from "../api/fetch-submit-contact-data/fetch-submit-contact-data";
import { ContactFormData } from "../types/contact-form";
import { useSubmitCooldown } from "../use-submit-cooldown/use-submit-cooldown";

export const useContactSubmit = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasError, setHasError] = useState(false);
  const { cooldownRemaining, startCooldown } = useSubmitCooldown();

  /** Resolves to whether the message was sent. */
  const submitContactData = async (data: ContactFormData) => {
    if (cooldownRemaining > 0) return false;

    setHasError(false);
    setIsSubmitting(true);
    const { isSuccess } = await fetchSubmitContactData({ body: data });
    setIsSubmitting(false);
    setHasError(!isSuccess);

    // Only after a sent message: a failed one should be retried right away.
    if (isSuccess) startCooldown();
    return isSuccess;
  };

  return { submitContactData, isSubmitting, hasError, cooldownRemaining };
};
