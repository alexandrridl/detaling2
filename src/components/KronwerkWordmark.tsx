interface KronwerkWordmarkProps {
  className?: string;
}

/**
 * Custom geometric architectural wordmark matching the studio wall signage:
 * clean wide sans-serif capitals with the signature three-bar "E".
 */
export function KronwerkWordmark({ className = 'h-4 w-auto' }: KronwerkWordmarkProps) {
  return (
    <svg
      viewBox="0 0 291 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="KRONWERK"
      role="img"
      className={className}
    >
      {/* K */}
      <path
        d="M3 2H7.2V14.2L19.4 2H24.8L12.1 14.5L25.4 28H19.8L7.2 15.1V28H3V2Z"
        fill="currentColor"
      />
      {/* R (open-top geometric signage letter) */}
      <path
        d="M38 2H50.5A7.65 7.65 0 0 1 51.8 17.19L59.6 28H54.9L46.9 17.3H41.9V28H38V13.4H50.5A3.75 3.75 0 0 0 50.5 5.9H38V2Z"
        fill="currentColor"
      />
      {/* O */}
      <path
        d="M84.5 1.5C92.4 1.5 98 7 98 15C98 23 92.4 28.5 84.5 28.5C76.6 28.5 71 23 71 15C71 7 76.6 1.5 84.5 1.5ZM84.5 5.4C79 5.4 75.3 9.4 75.3 15C75.3 20.6 79 24.6 84.5 24.6C90 24.6 93.7 20.6 93.7 15C93.7 9.4 90 5.4 84.5 5.4Z"
        fill="currentColor"
      />
      {/* N */}
      <path
        d="M111.5 2H115.9L130.6 21.1V2H134.8V28H130.6L115.7 8.6V28H111.5V2Z"
        fill="currentColor"
      />
      {/* W */}
      <path
        d="M148 2H152.4L158.1 21.3L164.5 2H168.5L174.9 21.3L180.6 2H185L176.9 28H172.7L166.5 9.1L160.3 28H156.1L148 2Z"
        fill="currentColor"
      />
      {/* Signature 3-bar E */}
      <path
        d="M198 2H217.5V5.9H198V2ZM198 13H215.2V16.9H198V13ZM198 24.1H217.5V28H198V24.1Z"
        fill="currentColor"
      />
      {/* R (open-top geometric signage letter) */}
      <path
        d="M231.5 2H244A7.65 7.65 0 0 1 245.3 17.19L253.1 28H248.4L240.4 17.3H235.4V28H231.5V13.4H244A3.75 3.75 0 0 0 244 5.9H231.5V2Z"
        fill="currentColor"
      />
      {/* K */}
      <path
        d="M265.5 2H269.7V14.2L281.9 2H287.3L274.6 14.5L287.9 28H282.3L269.7 15.1V28H265.5V2Z"
        fill="currentColor"
      />
    </svg>
  );
}
