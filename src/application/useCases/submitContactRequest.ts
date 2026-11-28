import type { ContactRequest, SiteContent } from '@/core/entities';
import type { ContactGateway } from '@/core/ports';
import { hasErrors, validateContactRequest, type ContactErrors } from '@/core/validation/contactValidation';

export type SubmitContactResult =
  | { readonly status: 'sent' }
  | { readonly status: 'invalid'; readonly errors: ContactErrors }
  | { readonly status: 'failed'; readonly reason: string };

/** Use case: validate a lead and hand it to whichever gateway is configured. */
export function makeSubmitContactRequest(gateway: ContactGateway) {
  return async function submitContactRequest(request: ContactRequest, content: SiteContent): Promise<SubmitContactResult> {
    const errors = validateContactRequest(request);
    if (hasErrors(errors)) return { status: 'invalid', errors };

    const result = await gateway.send(request, content);
    return result.ok ? { status: 'sent' } : { status: 'failed', reason: result.reason };
  };
}

export type SubmitContactRequest = ReturnType<typeof makeSubmitContactRequest>;
