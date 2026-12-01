import { ContactFormData } from "../../types/contact-form";

interface SubmitContactDataResponse {
  isSuccess: boolean;
  error?: unknown;
}

interface SubmitContactDataParams {
  body: ContactFormData;
}

export const fetchSubmitContactData = async (
  params: SubmitContactDataParams
): Promise<SubmitContactDataResponse> => {
  const { body } = params;

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    return { isSuccess: response.ok, error: null };
  } catch (error) {
    return {
      isSuccess: false,
      error,
    } as SubmitContactDataResponse;
  }
};
