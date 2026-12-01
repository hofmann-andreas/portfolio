"use client";

import { useState } from "react";

import { fetchSubmitContactData } from "../api/fetch-submit-contact-data/fetch-submit-contact-data";
import { ContactFormData } from "../types/contact-form";
import { useSubmitCooldown } from "../use-submit-cooldown/use-submit-cooldown";

export const useContactSubmit = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [hasError, setHasError] = useState(false);
  const { cooldownRemaining, startCooldown } = useSubmitCooldown();

  const submitContactData = async (data: ContactFormData) => {
    if (cooldownRemaining > 0) return;

    setIsSubmitting(true);
    const response = await fetchSubmitContactData({ body: data });
    setIsSuccess(response.isSuccess);
    setIsSubmitting(false);
    setHasError(!response.isSuccess);

    startCooldown();
  };

  return { submitContactData, isSuccess, isSubmitting, hasError, cooldownRemaining };
};
