import type { ContactRequest } from '../entities';

export type ContactField = 'name' | 'phone' | 'message';
export type ContactErrors = Partial<Record<ContactField, true>>;

const PHONE_PATTERN = /^\+?[0-9\s\-()]{7,20}$/;

/** Pure business rule — framework-free and trivially unit-testable. */
export function validateContactRequest(request: Pick<ContactRequest, 'name' | 'phone' | 'message'>): ContactErrors {
  const errors: ContactErrors = {};
  if (request.name.trim().length < 2) errors.name = true;
  if (!PHONE_PATTERN.test(request.phone.trim())) errors.phone = true;
  if (request.message.trim().length < 10) errors.message = true;
  return errors;
}

export const hasErrors = (errors: ContactErrors): boolean => Object.keys(errors).length > 0;
