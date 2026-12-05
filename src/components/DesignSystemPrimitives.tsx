import React from 'react';
import { AppIcon, type IconName } from './AppIcon';

export type BadgeVariant = 'numeric' | 'status' | 'success' | 'xp' | 'locked' | 'dot';

export const Badge: React.FC<{
  variant?: BadgeVariant;
  icon?: IconName;
  children?: React.ReactNode;
  className?: string;
}> = ({ variant = 'status', icon, children, className = '' }) => {
  if (variant === 'dot') {
    return (
      <span
        data-component-id="badge-dot"
        data-component-type="badge"
        data-component-variant="dot"
        role="status"
        aria-label="Unread notifications"
        className={`inline-block h-2 w-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(54,214,197,0.8)] ${className}`}
      />
    );
  }
  if (variant === 'numeric') {
    return (
      <span
        data-component-id="badge-numeric"
        data-component-type="badge"
        data-component-variant="numeric"
        role="status"
        className={`inline-flex min-w-[22px] h-[22px] items-center justify-center rounded-full bg-primary px-1.5 font-mono text-mono-sm text-on-primary ${className}`}
      >
        {children}
      </span>
    );
  }
  const styles: Record<Exclude<BadgeVariant, 'dot' | 'numeric'>, string> = {
    status: 'bg-primary-container text-on-primary-container',
    success: 'bg-success-container text-on-success-container',
    xp: 'bg-xp-gold-container text-on-xp-gold-container',
    locked: 'bg-surface-variant border border-outline text-text-secondary',
  };
  return (
    <span
      data-component-id={`badge-${variant}`}
      data-component-type="badge"
      data-component-variant={variant}
      role="status"
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-label text-label-sm ${styles[variant]} ${className}`}
    >
      {icon && <AppIcon name={icon} size={14} />}
      <span>{children}</span>
    </span>
  );
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'icon' | 'ai';
  icon?: IconName;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  icon,
  children,
  className = '',
  disabled,
  type = 'button',
  ...rest
}) => {
  if (variant === 'icon') {
    return (
      <button
        type={type}
        disabled={disabled}
        data-component-id="button-icon"
        data-component-type="button"
        data-component-variant="icon"
        className={`relative inline-flex h-10 w-10 items-center justify-center rounded bg-glass/80 border border-outline-variant text-text-primary transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${className}`}
        {...rest}
      >
        {icon ? <AppIcon name={icon} size={20} /> : children}
      </button>
    );
  }

  const base =
    'inline-flex items-center justify-center gap-2 rounded font-label text-label-lg transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary';

  const variantClasses: Record<Exclude<ButtonProps['variant'], 'icon' | undefined>, string> = {
    primary: disabled
      ? 'bg-surface-variant px-5 py-2.5 text-text-secondary opacity-50 cursor-not-allowed border border-outline-variant'
      : 'bg-primary px-5 py-2.5 text-on-primary shadow-[0_0_20px_rgba(139,124,255,0.28)] hover:brightness-110 active:scale-[0.98]',
    secondary:
      'bg-glass/80 backdrop-blur-md border border-outline px-5 py-2.5 text-text-primary hover:border-primary hover:bg-primary-container/40 active:scale-[0.98]',
    tertiary: 'px-4 py-2.5 text-secondary hover:bg-secondary-container/40',
    ai: 'bg-secondary-container border border-secondary/40 px-4 py-2.5 text-on-secondary-container hover:bg-secondary hover:text-on-secondary',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${base} ${variantClasses[variant]} ${className}`}
      {...rest}
    >
      {icon && <AppIcon name={icon} size={18} />}
      {children}
    </button>
  );
};

export const GlassCard: React.FC<{
  children: React.ReactNode;
  variant?: 'elevated' | 'action' | 'surface';
  className?: string;
}> = ({ children, variant = 'elevated', className = '' }) => {
  const styles = {
    elevated: 'rounded-md bg-glass/85 backdrop-blur-md border border-outline-variant p-6 shadow-[0_12px_32px_rgba(8,13,24,0.65)]',
    action: 'rounded-lg bg-glass/90 backdrop-blur-md border border-primary/40 p-5 shadow-[0_16px_40px_rgba(8,13,24,0.75)]',
    surface: 'rounded-md bg-surface border border-outline-variant p-5',
  };
  return <article className={`${styles[variant]} ${className}`}>{children}</article>;
};
