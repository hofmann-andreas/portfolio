export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  /** Honeypot. Hidden from people, so a value here means a bot filled the form in. */
  website: string;
}
