export function Mark({ className = "mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="8" fill="currentColor" />
      <path
        fill="#e2b15a"
        d="M24 6l7.2 11h-4.2L33 26h-5l5 9H15l5-9h-5l6-9H16.8L24 6z"
      />
      <rect x="21.5" y="35" width="5" height="6" fill="#e2b15a" />
    </svg>
  );
}
