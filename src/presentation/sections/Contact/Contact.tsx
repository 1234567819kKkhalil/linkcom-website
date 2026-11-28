import type { ReactNode } from 'react';
import type { IconName } from '@/core/entities';
import { useLocale } from '@/presentation/providers/LocaleProvider';
import { Section, SectionHeading } from '@/presentation/components/ui/Section';
import { Reveal } from '@/presentation/components/ui/Reveal';
import { Button } from '@/presentation/components/ui/Button';
import { Icon } from '@/presentation/components/ui/Icon';
import { cx } from '@/presentation/utils/cx';
import { useContactForm } from './useContactForm';
import styles from './Contact.module.css';

export function Contact() {
  const { content, company, locale } = useLocale();
  const { contact } = content;
  const { form, labels } = contact;
  const { values, errors, status, onChange, onSubmit } = useContactForm();

  const info: { icon: IconName; label: string; value: string; href?: string; ltr?: boolean }[] = [
    { icon: 'phone', label: labels.phone, value: company.phoneDisplay, href: `tel:${company.phone}`, ltr: true },
    { icon: 'mail', label: labels.email, value: company.email, href: `mailto:${company.email}`, ltr: true },
    { icon: 'pin', label: labels.address, value: company.address[locale], href: company.mapUrl },
    { icon: 'clock', label: labels.hours, value: company.hours[locale] },
  ];

  return (
    <Section id="contact" tone="elevated">
      <SectionHeading eyebrow={contact.eyebrow} title={contact.title} description={contact.description} />

      <div className={styles.layout}>
        <Reveal className={styles.info}>
          <ul className={styles.infoList}>
            {info.map((item) => {
              const body = (
                <>
                  <span className={styles.infoIcon}>
                    <Icon name={item.icon} size={20} />
                  </span>
                  <span className={styles.infoText}>
                    <small>{item.label}</small>
                    <strong className={cx(item.ltr && 'ltr-nums')}>{item.value}</strong>
                  </span>
                </>
              );
              return (
                <li key={item.label}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className={styles.infoItem}
                      {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={styles.infoItem}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <a
            href={`https://wa.me/${company.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsapp}
          >
            <Icon name="whatsapp" size={26} />
            <span>{content.common.whatsapp}</span>
            <Icon name="arrow" size={18} />
          </a>

          <ul className={styles.socials}>
            {company.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <Icon name={s.icon} size={19} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className={styles.formWrap}>
          <form className={styles.form} onSubmit={onSubmit} noValidate>
            <div className={styles.row}>
              <Field id="name" label={form.name} error={errors.name ? form.errors.name : undefined}>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder={form.namePlaceholder}
                  value={values.name}
                  onChange={onChange}
                  aria-invalid={!!errors.name}
                />
              </Field>
              <Field id="phone" label={form.phone} error={errors.phone ? form.errors.phone : undefined}>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  dir="ltr"
                  autoComplete="tel"
                  placeholder={form.phonePlaceholder}
                  value={values.phone}
                  onChange={onChange}
                  aria-invalid={!!errors.phone}
                />
              </Field>
            </div>

            <Field id="serviceId" label={form.service}>
              <select id="serviceId" name="serviceId" value={values.serviceId} onChange={onChange}>
                <option value="">{form.servicePlaceholder}</option>
                {content.services.items.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="message" label={form.message} error={errors.message ? form.errors.message : undefined}>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder={form.messagePlaceholder}
                value={values.message}
                onChange={onChange}
                aria-invalid={!!errors.message}
              />
            </Field>

            <Button type="submit" size="lg" icon="send" fullWidth disabled={status === 'submitting'}>
              {form.submit}
            </Button>

            <p className={cx(styles.note, status === 'sent' && styles.success)} role="status" aria-live="polite">
              {status === 'sent' ? form.success : form.note}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className={cx(styles.field, error && styles.invalid)}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
