import { isMistypedEmail } from "@/feature/contact/util/email-domains";

// Shared with the /api/contact route, which re-checks every field on the server.
// Any script's letters plus combining marks, so Jürg, José, Zoë and Łukasz pass.
// \s is safe here: the API route collapses whitespace before the name reaches a mail header.
export const NAME_PATTERN = /^[\p{L}\p{M}\s'’.-]+$/u;
export const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const NAME_LENGTH = { min: 2, max: 50 };
export const MESSAGE_LENGTH = { min: 20, max: 3000 };

export const nameValidation = {
  required: "Name is required",
  minLength: {
    value: NAME_LENGTH.min,
    message: `Name must be at least ${NAME_LENGTH.min} characters`,
  },
  maxLength: {
    value: NAME_LENGTH.max,
    message: `Name cannot exceed ${NAME_LENGTH.max} characters`,
  },
  pattern: {
    value: NAME_PATTERN,
    message: "Name can only contain letters, spaces, hyphens, apostrophes and periods",
  },
  validate: {
    notOnlySpaces: (value: string) => value.trim().length > 0 || "Name cannot be only spaces",
    // The API route trims before checking the length, so "A " must fail here too.
    minLengthTrimmed: (value: string) =>
      value.trim().length >= NAME_LENGTH.min ||
      `Name must be at least ${NAME_LENGTH.min} characters`,
  },
};

export const emailValidation = {
  required: "Email is required",
  pattern: {
    value: EMAIL_PATTERN,
    message: "Please enter a valid email address",
  },
  validate: {
    notOnlySpaces: (value: string) => value.trim().length > 0 || "Email cannot be only spaces",
    notMistyped: (value: string) => !isMistypedEmail(value) || "This email domain looks mistyped",
  },
};

export const messageValidation = {
  required: "Message is required",
  minLength: {
    value: MESSAGE_LENGTH.min,
    message: `Message must be at least ${MESSAGE_LENGTH.min} characters`,
  },
  maxLength: {
    value: MESSAGE_LENGTH.max,
    message: `Message cannot exceed ${MESSAGE_LENGTH.max} characters`,
  },
  validate: {
    notOnlySpaces: (value: string) =>
      value.trim().length >= MESSAGE_LENGTH.min || "Message must contain actual text",
  },
};
