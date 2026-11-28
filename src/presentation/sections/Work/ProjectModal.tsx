import { useEffect, useRef } from 'react';
import type { Project, SiteContent } from '@/core/entities';
import { useLockBodyScroll } from '@/presentation/hooks/useScroll';
import { SmartImage } from '@/presentation/components/ui/SmartImage';
import { TechLogo } from '@/presentation/components/ui/TechLogo';
import { Button } from '@/presentation/components/ui/Button';
import { Icon } from '@/presentation/components/ui/Icon';
import { StoreBadges } from './StoreBadges';
import styles from './ProjectModal.module.css';

interface ProjectModalProps {
  project: Project;
  content: SiteContent;
  onClose: () => void;
}

/** Accessible project details dialog: Esc / backdrop to close, focus moved in and restored. */
export function ProjectModal({ project, content, onClose }: ProjectModalProps) {
  const { work, tech } = content;
  const closeRef = useRef<HTMLButtonElement | null>(null);
  useLockBodyScroll(true);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  const techLabel = (id: string) => tech.items.find((t) => t.id === id)?.label ?? id;
  const titleId = `project-${project.id}-title`;
  const stopPropagation = (e: { stopPropagation(): void }) => e.stopPropagation();

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={stopPropagation}
      >
        <button ref={closeRef} type="button" className={styles.close} onClick={onClose} aria-label={work.close}>
          <Icon name="close" size={20} />
        </button>

        <div className={styles.cover}>
          <SmartImage photo={project.cover} className={styles.coverImg} eager />
          <span className={styles.type}>{work.filters[project.type]}</span>
        </div>

        <div className={styles.body}>
          <h3 id={titleId} className={styles.title}>
            {project.title}
          </h3>

          <dl className={styles.meta}>
            <div>
              <dt>{work.labels.client}</dt>
              <dd>{project.client}</dd>
            </div>
            <div>
              <dt>{work.labels.category}</dt>
              <dd>{project.category}</dd>
            </div>
            <div>
              <dt>{work.labels.year}</dt>
              <dd className="ltr-nums">{project.year}</dd>
            </div>
          </dl>

          <p className={styles.description}>{project.description}</p>

          <h4 className={styles.subTitle}>{work.labels.features}</h4>
          <ul className={styles.features}>
            {project.features.map((f) => (
              <li key={f}>
                <Icon name="check" size={15} strokeWidth={2.4} />
                {f}
              </li>
            ))}
          </ul>

          <h4 className={styles.subTitle}>{work.labels.tech}</h4>
          <ul className={styles.tech}>
            {project.tech.map((id) => (
              <li key={id}>
                <TechLogo id={id} size={16} />
                {techLabel(id)}
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <StoreBadges links={project.links} labels={work.labels} />
            {project.links.website && (
              <Button href={project.links.website} target="_blank" rel="noopener noreferrer" icon="globe" iconPosition="start">
                {work.labels.visit}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
