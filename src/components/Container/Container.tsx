import React from 'react';
import styles from './Container.module.scss';

export interface ContainerProps {
  children: React.ReactNode;
  /**
   * The breakpoint whose width caps the container: `sm` 640px, `md` 768px, `lg` 1024px,
   * `xl` 1280px, `xxl` 1600px. With none, the cap is the app's `--container-max-width`,
   * or 1280px where that is not set.
   */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
  className?: string;
  as?: React.ElementType;
}

export default function Container({ children, size, className, as: Tag = 'div' }: ContainerProps) {
  const widthClass = size ? styles[size] : styles.pageWidth;
  const classes = [styles.container, widthClass, className].filter(Boolean).join(' ');
  return <Tag className={classes}>{children}</Tag>;
}
