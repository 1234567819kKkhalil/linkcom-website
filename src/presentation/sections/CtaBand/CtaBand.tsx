import { useLocale } from '@/presentation/providers/LocaleProvider';
import { Container } from '@/presentation/components/ui/Section';
import { Reveal } from '@/presentation/components/ui/Reveal';
import { Button } from '@/presentation/components/ui/Button';
import styles from './CtaBand.module.css';

export function CtaBand() {
  const { content, company } = useLocale();
  const { ctaBand } = content;

  return (
    <section className={styles.section}>
      <Container>
        <Reveal variant="scale">
          <div className={styles.band} data-theme="dark">
            <img src="/brand/mark-light.png" alt="" aria-hidden="true" className={styles.watermark} width={189} height={219} />
            <div className={styles.copy}>
              <h2>{ctaBand.title}</h2>
              <p>{ctaBand.description}</p>
            </div>
            <div className={styles.actions}>
              <Button href="#contact" size="lg" icon="arrow" className={styles.primary}>
                {ctaBand.primary}
              </Button>
              <Button
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                variant="ghost"
                icon="whatsapp"
                iconPosition="start"
              >
                {ctaBand.secondary}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
