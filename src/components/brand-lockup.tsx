export function ButterflyLogo({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path
        d="M47 48C39 44 31 39 26 29 21 19 12 13 7 19 2 26 8 39 15 44 23 50 34 50 47 53Z"
        fill="var(--green, #173c2d)"
      />
      <path
        d="M46 56C36 57 29 62 21 69 14 75 13 84 19 87 27 91 37 83 42 74 45 68 47 62 48 57Z"
        fill="var(--green, #173c2d)"
      />
      <path
        d="M53 48C61 44 69 39 74 29 79 19 88 13 93 19 98 26 92 39 85 44 77 50 66 50 53 53Z"
        fill="var(--copper, #c99a3b)"
      />
      <path
        d="M54 56C64 57 71 62 79 69 86 75 87 84 81 87 73 91 63 83 58 74 55 68 53 62 52 57Z"
        fill="var(--copper, #c99a3b)"
      />
      <path
        d="M9 42C21 37 34 39 48 48M17 79C25 69 37 65 48 57M91 42C79 37 66 39 52 48M83 79C75 69 63 65 52 57"
        stroke="var(--paper, #f8f8f2)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M48 44C45 34 40 27 34 22M52 44C55 34 60 27 66 22"
        stroke="var(--green, #173c2d)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="33" cy="21" r="2.5" fill="var(--green, #173c2d)" />
      <circle cx="67" cy="21" r="2.5" fill="var(--green, #173c2d)" />
      <path
        d="M50 43C54 43 54 49 53 55 52 63 52 74 50 79 48 74 48 63 47 55 46 49 46 43 50 43Z"
        fill="var(--green, #173c2d)"
      />
      <circle cx="50" cy="42" r="3" fill="var(--green, #173c2d)" />
    </svg>
  );
}

type BrandLockupProps = {
  compact?: boolean;
  onClick?: () => void;
};

export function BrandLockup({ compact = false, onClick }: BrandLockupProps) {
  return (
    <button
      type="button"
      className={`brand ${compact ? "compact" : ""}`}
      onClick={onClick}
      aria-label="Arthaprakriya Advisors LLP — Return to home"
    >
      <span className="brand-mark" aria-hidden="true">
        <ButterflyLogo size={compact ? 17 : 20} />
      </span>
      <span className="brand-text">
        <strong>Arthaprakriya</strong>
        <small>Advisors LLP</small>
      </span>
    </button>
  );
}
