import { useCallback, useMemo, useState } from 'react';
import type { Project, ProjectType } from '@/core/entities';
import { useLocale } from '@/presentation/providers/LocaleProvider';
import { Section, SectionHeading } from '@/presentation/components/ui/Section';
import { Reveal } from '@/presentation/components/ui/Reveal';
import { SmartImage } from '@/presentation/components/ui/SmartImage';
import { TechLogo } from '@/presentation/components/ui/TechLogo';
import { Icon } from '@/presentation/components/ui/Icon';
import { cx } from '@/presentation/utils/cx';
import { ProjectModal } from './ProjectModal';
import styles from './Work.module.css';

type Filter = 'all' | ProjectType;
const FILTERS: readonly Filter[] = ['all', 'app', 'web', 'system'];

export function Work() {
  const { content } = useLocale();
  const { work } = content;
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  const visible = useMemo(
    () => (filter === 'all' ? work.items : work.items.filter((p) => p.type === filter)),
    [filter, work.items],
  );
  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: work.items.length, app: 0, web: 0, system: 0 };
    work.items.forEach((p) => (c[p.type] += 1));
    return c;
  }, [work.items]);

  return (
    <Section id="work">
      <SectionHeading eyebrow={work.eyebrow} title={work.title} description={work.description} />

      <Reveal>
        <div className={styles.filters} role="tablist" aria-label={work.eyebrow}>
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              className={cx(styles.filter, filter === f && styles.active)}
              onClick={() => setFilter(f)}
            >
              {work.filters[f]}
              <span className={cx(styles.count, 'ltr-nums')}>{counts[f]}</span>
            </button>
          ))}
        </div>
      </Reveal>

      {visible.length === 0 ? (
        <p className={styles.empty}>{work.labels.empty}</p>
      ) : (
        <ul className={styles.grid}>
          {visible.map((project, i) => (
            <Reveal as="li" key={`${filter}-${project.id}`} delay={(i % 3) * 80} className={styles.cell}>
              <button type="button" className={styles.card} onClick={() => setSelected(project)}>
                <span className={styles.media}>
                  <SmartImage photo={project.cover} className={styles.photo} />
                  <span className={styles.type}>
                    <Icon name={project.type === 'app' ? 'smartphone' : project.type === 'web' ? 'monitor' : 'layers'} size={14} />
                    {work.filters[project.type]}
                  </span>
                  <span className={styles.view}>
                    {work.viewDetails}
                    <Icon name="arrow" size={16} />
                  </span>
                </span>
                <span className={styles.body}>
                  <span className={styles.category}>{project.category}</span>
                  <span className={styles.title}>{project.title}</span>
                  <span className={styles.summary}>{project.summary}</span>
                  <span className={styles.techRow}>
                    {project.tech.slice(0, 4).map((id) => (
                      <span key={id} className={styles.techDot}>
                        <TechLogo id={id} size={15} />
                      </span>
                    ))}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      )}

      {selected && <ProjectModal project={selected} content={content} onClose={close} />}
    </Section>
  );
}
