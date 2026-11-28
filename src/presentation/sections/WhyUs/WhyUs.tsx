import { useLocale } from '@/presentation/providers/LocaleProvider';
import { Section, SectionHeading } from '@/presentation/components/ui/Section';
import { Reveal } from '@/presentation/components/ui/Reveal';
import { Button } from '@/presentation/components/ui/Button';
import { Icon } from '@/presentation/components/ui/Icon';
import styles from './WhyUs.module.css';

export function WhyUs() {
  const { content } = useLocale();
  const { why } = content;

  return (
    <Section id="why">
      <div className={styles.layout}>
        <div className={styles.aside}>
          <SectionHeading align="start" eyebrow={why.eyebrow} title={why.title} description={why.description} />
          <Reveal delay={200}>
            <Button href="#contact" icon="arrow">
              {content.common.cta}
            </Button>
          </Reveal>
        </div>

        <div className={styles.grid}>
          {why.items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 100} className={styles.item}>
              <span className={styles.icon}>
                <Icon name={item.icon} size={22} />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
