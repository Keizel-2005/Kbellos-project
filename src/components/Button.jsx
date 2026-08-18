function Button({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  className = '',
}) {
  return (
    <button
      type={type}
      className={`kb-button kb-button-${variant} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;