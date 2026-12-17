import { Link } from 'react-router';


export default function ActionButton({
  children,
  variant = 'solid', // 'solid' | 'gold' | 'outline' | 'chip' | 'lang' | 'icon'
  effect = 'fade-click', // 'fade-click' | 'sheen' | 'pulse' | 'none'
  active = false,
  icon = null,
  prefix = null,
  suffix = null,
  to = null,
  href = null,
  type = 'button',
  className = '',
  disabled = false,
  onClick,
  ...rest
}) {
  const classes = [
    'ui-btn',
    `ui-btn--${variant}`,
    effect !== 'none' ? `ui-effect--${effect}` : '',
    active ? 'is-active' : '',
    disabled ? 'is-disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span className="ui-btn__fx" aria-hidden="true" />
      {prefix && <span className="ui-btn__addon ui-btn__prefix">{prefix}</span>}
      {icon && <span className="ui-btn__icon">{icon}</span>}
      {children != null && <span className="ui-btn__label">{children}</span>}
      {suffix && <span className="ui-btn__addon ui-btn__suffix">{suffix}</span>}
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className={classes}
        aria-pressed={active || undefined}
        aria-disabled={disabled || undefined}
        onClick={disabled ? (e) => e.preventDefault() : onClick}
        {...rest}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-pressed={active || undefined}
        aria-disabled={disabled || undefined}
        onClick={disabled ? (e) => e.preventDefault() : onClick}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      aria-pressed={active || undefined}
      onClick={onClick}
      {...rest}
    >
      {content}
    </button>
  );
}