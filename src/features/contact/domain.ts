export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** The form as typed, trimmed and cut to sane lengths. */
export function cleanContact(input: ContactInput): ContactInput {
  return {
    name: String(input.name).trim().slice(0, 120),
    email: String(input.email).trim().slice(0, 200),
    message: String(input.message).trim().slice(0, 4000),
  };
}

/** A message can be sent when it has a name, a valid address and a few words. */
export function readyToSend(c: ContactInput): boolean {
  return Boolean(c.name) && EMAIL.test(c.email) && c.message.length >= 5;
}
