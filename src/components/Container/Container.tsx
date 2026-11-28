import React from 'react';
import styles from './Container.module.scss';

export interface ContainerProps {
  children: React.ReactNode;
  /**
   * The breakpoint whose width caps the container: `sm` 640px, `md` 768px, `lg` 1024px,
   * `xl` 1280px, `xxl` 1600px.
   */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
  className?: string;
  as?: React.ElementType;
}

export default function Container({
  children,
  size = 'xl',
  className,
  as: Tag = 'div',
}: ContainerProps) {
  const classes = [styles.container, styles[size], className].filter(Boolean).join(' ');
  return <Tag className={classes}>{children}</Tag>;
}
