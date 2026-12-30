import React from "react";

export function PistonIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Piston body with skirt arch */}
      <path d="M5 4.5C5 3.67 5.67 3 6.5 3h11c.83 0 1.5.67 1.5 1.5V20c0 .55-.45 1-1 1h-2.2a1 1 0 0 1-.9-.56l-.48-.98a2.7 2.7 0 0 0-4.84 0l-.48.98a1 1 0 0 1-.9.56H6a1 1 0 0 1-1-1V4.5Z" />
      {/* Top & second piston ring grooves */}
      <line x1="5" y1="6.8" x2="19" y2="6.8" />
      <line x1="5" y1="9.6" x2="19" y2="9.6" />
      {/* Wrist pin bore */}
      <circle cx="12" cy="14.4" r="2.3" />
    </svg>
  );
}

export function PistonRingIcon({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      {/* Top compression ring with characteristic end-gap */}
      <path d="M14.6 4.4C18.3 4.9 20.5 6.3 20.5 8c0 2.1-3.8 3.8-8.5 3.8S3.5 10.1 3.5 8c0-1.7 2.2-3.1 5.9-3.6" />
      {/* Second scraper ring with end-gap */}
      <path d="M15.1 9.6C18.5 10.2 20.5 11.4 20.5 13c0 2.1-3.8 3.8-8.5 3.8S3.5 15.1 3.5 13c0-1.6 2-2.8 5.4-3.4" />
      {/* Oil control ring with end-gap */}
      <path d="M15.1 14.6C18.5 15.2 20.5 16.4 20.5 18c0 2.1-3.8 3.8-8.5 3.8S3.5 20.1 3.5 18c0-1.6 2-2.8 5.4-3.4" />
    </svg>
  );
}

export function PartFinderIcon({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Precision search lens */}
      <circle cx="10.5" cy="10.5" r="7" />
      {/* Handle */}
      <line x1="15.8" y1="15.8" x2="20.5" y2="20.5" strokeWidth="2.2" />
      {/* Mini piston/cylinder part inside lens */}
      <rect x="7.8" y="7.5" width="5.4" height="5.8" rx="1" strokeWidth="1.5" />
      <line x1="7.8" y1="9.6" x2="13.2" y2="9.6" strokeWidth="1.3" />
      <circle cx="10.5" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
