import { useEffect, useRef, useState } from 'react';
import type { Project, SiteContent } from '@/core/entities';
import { useLockBodyScroll } from '@/presentation/hooks/useScroll';
import { SmartImage } from '@/presentation/components/ui/SmartImage';
import { TechLogo } from '@/presentation/components/ui/TechLogo';
import { Button } from '@/presentation/components/ui/Button';
import { Icon } from '@/presentation/components/ui/Icon';
import { cx } from '@/presentation/utils/cx';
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
  const [shot, setShot] = useState<number | null>(null);
  useLockBodyScroll(true);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previouslyFocused?.focus?.();
  }, []);

  useEffect(() => {
    const count = project.gallery.length;
    const onKey = (e: KeyboardEvent) => {
      if (shot !== null) {
        if (e.key === 'Escape') setShot(null);
        // In RTL the "next" image sits to the left.
        const forward = document.documentElement.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
        const backward = forward === 'ArrowLeft' ? 'ArrowRight' : 'ArrowLeft';
        if (e.key === forward) setShot((i) => (i === null ? i : (i + 1) % count));
        if (e.key === backward) setShot((i) => (i === null ? i : (i - 1 + count) % count));
        return;
      }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, shot, project.gallery.length]);

  const techLabel = (id: string) => tech.items.find((t) => t.id === id)?.label ?? id;
  const titleId = `project-${project.id}-title`;
  const stopPropagation = (e: { stopPropagation(): void }) => e.stopPropagation();
  const total = project.gallery.length;
  const step = (delta: number) => (e: { stopPropagation(): void }) => {
    e.stopPropagation();
    setShot((i) => (i === null ? i : (i + delta + total) % total));
  };
  const closeShot = (e: { stopPropagation(): void }) => {
    e.stopPropagation();
    setShot(null);
  };
  const hasLinks = Boolean(project.links.appStore || project.links.googlePlay || project.links.website);

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby={titleId} onClick={stopPropagation}>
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

          {hasLinks && (
            <div className={styles.actions}>
              <StoreBadges links={project.links} labels={work.labels} />
              {project.links.website && (
                <Button href={project.links.website} target="_blank" rel="noopener noreferrer" icon="globe" iconPosition="start" variant="ghost">
                  {work.labels.visit}
                </Button>
              )}
            </div>
          )}

          {project.gallery.length > 0 && (
            <>
              <h4 className={styles.subTitle}>{work.labels.gallery}</h4>
              <ul className={cx(styles.gallery, project.type !== 'app' && styles.wide)}>
                {project.gallery.map((photo, i) => (
                  <li key={photo.src}>
                    <button
                      type="button"
                      className={styles.shot}
                      onClick={() => setShot(i)}
                      aria-label={`${work.labels.openImage}: ${photo.alt}`}
                    >
                      <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {project.highlights && project.highlights.length > 0 ? (
            <>
              <h4 className={styles.subTitle}>{work.labels.features}</h4>
              <ol className={cx(styles.highlights, project.highlights.length % 4 === 0 && styles.four)}>
                {project.highlights.map((h, i) => (
                  <li key={h.title}>
                    <span className={cx(styles.num, 'ltr-nums')}>{i + 1}</span>
                    <strong>{h.title}</strong>
                    <p>{h.description}</p>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            project.features.length > 0 && (
              <>
                <h4 className={styles.subTitle}>{work.labels.features}</h4>
                <ul className={styles.features}>
                  {project.features.map((f) => (
                    <li key={f}>
                      <Icon name="check" size={15} strokeWidth={2.4} />
                      {f}
                    </li>
                  ))}
                </ul>
              </>
            )
          )}

          {project.sections && project.sections.length > 0 && (
            <>
              <h4 className={styles.subTitle}>{work.labels.about}</h4>
              <div className={styles.sections}>
                {project.sections.map((section) => (
                  <section key={section.title} className={styles.section}>
                    <h5>{section.title}</h5>
                    <ul>
                      {section.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
              {project.closing && <p className={styles.closing}>{project.closing}</p>}
            </>
          )}

          <h4 className={styles.subTitle}>{work.labels.tech}</h4>
          <ul className={styles.tech}>
            {project.tech.map((id) => (
              <li key={id}>
                <TechLogo id={id} size={16} />
                {techLabel(id)}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {shot !== null && project.gallery[shot] && (
        <div className={styles.lightbox} onClick={closeShot}>
          <img
            src={project.gallery[shot]!.src}
            alt={project.gallery[shot]!.alt}
            className={styles.lightboxImg}
            onClick={stopPropagation}
          />
          <button type="button" className={cx(styles.lbBtn, styles.lbClose)} onClick={() => setShot(null)} aria-label={work.close}>
            <Icon name="close" size={22} />
          </button>
          {project.gallery.length > 1 && (
            <>
              <button
                type="button"
                className={cx(styles.lbBtn, styles.lbPrev)}
                onClick={step(-1)}
                aria-label="previous"
              >
                <Icon name="arrow" size={22} />
              </button>
              <button
                type="button"
                className={cx(styles.lbBtn, styles.lbNext)}
                onClick={step(1)}
                aria-label="next"
              >
                <Icon name="arrow" size={22} />
              </button>
              <span className={cx(styles.lbCount, 'ltr-nums')}>
                {shot + 1} / {project.gallery.length}
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
