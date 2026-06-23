export function ArrowRightIcon({ size = 22 }) {
  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <path d="M4 12h15M14 6l6 6-6 6" stroke="currentColor" strokeLinecap="square" strokeWidth="1.5" />
    </svg>
  );
}

export function ArrowDownIcon({ size = 22 }) {
  return (
    <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <path d="M12 4v15M6 14l6 6 6-6" stroke="currentColor" strokeLinecap="square" strokeWidth="1.5" />
    </svg>
  );
}

export function MenuIcon({ open }) {
  return (
    <span aria-hidden="true" className={`menu-icon ${open ? "is-open" : ""}`}>
      <span />
      <span />
    </span>
  );
}
