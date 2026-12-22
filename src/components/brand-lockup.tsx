export function ButterflyLogo({ size = 20 }: { size?: number }) {
  return (
    <img
      className="butterfly-logo-image"
      src="/arthaprakriya-butterfly-logo.jpg"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
    />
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
