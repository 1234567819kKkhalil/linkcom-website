import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import type { IconName } from '@/core/entities';
import { cx } from '@/presentation/utils/cx';
import { Icon } from './Icon';
import styles from './Button.module.css';

type Variant = 'primary' | 'ghost' | 'outline';
type Size = 'md' | 'lg' | 'sm';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconPosition?: 'start' | 'end';
  fullWidth?: boolean;
  children: ReactNode;
}

type LinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type NativeButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export type ButtonProps = LinkProps | NativeButtonProps;

/** Polymorphic button: renders <a> when `href` is set, otherwise <button>. */
export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', icon, iconPosition = 'end', fullWidth, children, className, ...rest } = props;
  const classes = cx(styles.btn, styles[variant], styles[size], fullWidth && styles.full, className);
  const content = (
    <>
      {icon && iconPosition === 'start' && <Icon name={icon} size={18} className={styles.icon} />}
      <span>{children}</span>
      {icon && iconPosition === 'end' && <Icon name={icon} size={18} className={styles.icon} />}
    </>
  );

  if (typeof rest.href === 'string') {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }
  return (
    <button className={classes} type="button" {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
