import { CheckCircle2, X } from "lucide-react";
import { useEffect } from "react";

export function SuccessToast({
  message,
  onClose,
}: {
  message: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const timeout = window.setTimeout(onClose, 4200);
    return () => window.clearTimeout(timeout);
  }, [onClose]);

  return (
    <div className="success-toast" role="status" aria-live="polite">
      <CheckCircle2 size={19} aria-hidden="true" />
      <span>{message}</span>
      <button type="button" aria-label="Dismiss notification" onClick={onClose}>
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
