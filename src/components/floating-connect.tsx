import { Headset } from "lucide-react";
import { useAdvisorForm } from "@/components/advisor-form";

// Floating "Talk to us" pill button, dark with a shadow, fixed at the bottom right.
export function FloatingConnect() {
  const openAdvisorForm = useAdvisorForm();

  return (
    <button
      type="button"
      className="fixed bottom-6 right-6 z-40 bg-[#14261e] text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2 font-medium text-sm transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b9814a]"
      onClick={() => openAdvisorForm()}
      aria-label="Talk to us"
    >
      <Headset size={18} />
      <span>Talk to us</span>
    </button>
  );
}
