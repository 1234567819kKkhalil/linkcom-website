import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import type { ServiceId } from '@/core/entities';
import type { ContactErrors, ContactField } from '@/core/validation/contactValidation';
import { useDependencies } from '@/presentation/providers/DependenciesProvider';
import { useLocale } from '@/presentation/providers/LocaleProvider';
import { useServiceIntent } from '@/presentation/state/serviceIntent';

interface FormValues {
  name: string;
  phone: string;
  serviceId: ServiceId | '';
  message: string;
}

const EMPTY: FormValues = { name: '', phone: '', serviceId: '', message: '' };

type Status = 'idle' | 'submitting' | 'sent' | 'failed';

/** View-model for the contact form: state + handlers, no markup. */
export function useContactForm() {
  const { submitContactRequest } = useDependencies();
  const { content, locale } = useLocale();
  const intent = useServiceIntent();

  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  // A service card was clicked → pre-select it.
  useEffect(() => {
    if (intent) setValues((v) => ({ ...v, serviceId: intent }));
  }, [intent]);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (name in errors) setErrors((prev) => ({ ...prev, [name as ContactField]: undefined }));
    if (status !== 'idle') setStatus('idle');
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    const result = await submitContactRequest(
      {
        name: values.name,
        phone: values.phone,
        message: values.message,
        serviceId: values.serviceId || undefined,
        locale,
      },
      content,
    );

    if (result.status === 'invalid') {
      setErrors(result.errors);
      setStatus('idle');
      return;
    }
    if (result.status === 'sent') {
      setValues(EMPTY);
      setErrors({});
      setStatus('sent');
      return;
    }
    setStatus('failed');
  };

  return { values, errors, status, onChange, onSubmit };
}
