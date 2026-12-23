export default function RollLink({
  href,
  children,
  className = '',
  target,
  rel,
  onClick,
  ariaLabel,
}) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`group relative inline-flex overflow-hidden leading-tight ${className}`}
    >
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute left-0 top-full inline-block text-[#c2a4ff] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
      >
        {children}
      </span>
    </a>
  );
}
