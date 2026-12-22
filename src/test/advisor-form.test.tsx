import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { submitEnquiry } = vi.hoisted(() => ({
  submitEnquiry: vi.fn(),
}));

vi.mock("@tanstack/react-start", () => ({
  useServerFn: () => submitEnquiry,
}));

vi.mock("@/lib/enquiries.functions", () => ({
  submitAdvisorEnquiry: submitEnquiry,
}));

import {
  AdvisorCounsellingPage,
  AdvisorFormProvider,
  useAdvisorForm,
} from "@/components/advisor-form";

function OpenCounsellingPage() {
  const openForm = useAdvisorForm();
  return (
    <button type="button" onClick={() => openForm({ presentation: "page" })}>
      Open counselling
    </button>
  );
}

function renderCounsellingPage() {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <AdvisorFormProvider>
        <OpenCounsellingPage />
        <AdvisorCounsellingPage onDone={() => undefined} />
      </AdvisorFormProvider>
    </QueryClientProvider>,
  );
}

describe("advisor counselling page", () => {
  beforeEach(() => {
    submitEnquiry.mockReset();
    submitEnquiry.mockResolvedValue({ ok: true });
  });

  it("opens without a dialog and sends counselling preferences through the shared enquiry flow", async () => {
    renderCounsellingPage();

    fireEvent.click(screen.getByRole("button", { name: "Open counselling" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Full name"), {
      target: { value: "Asha Rao" },
    });
    fireEvent.change(screen.getByLabelText("Phone number"), {
      target: { value: "9876543210" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Request free counselling" }));
    expect(await screen.findByText("Choose your preferred region.")).toBeInTheDocument();
    expect(submitEnquiry).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("Preferred region"), {
      target: { value: "Bengaluru (Karnataka) — Vidya" },
    });
    fireEvent.change(screen.getByLabelText("What would you like to study?"), {
      target: { value: "Engineering & Technology" },
    });
    fireEvent.change(screen.getByLabelText("Annual tuition budget"), {
      target: { value: "₹1–3 lakh" },
    });
    fireEvent.click(screen.getByLabelText("Afternoon (1 PM – 4 PM)"));

    fireEvent.click(screen.getByRole("button", { name: "Request free counselling" }));

    await waitFor(() => expect(submitEnquiry).toHaveBeenCalledTimes(1));
    const [{ data }] = submitEnquiry.mock.calls[0];
    expect(data).toMatchObject({
      name: "Asha Rao",
      phone: "9876543210",
      interest: "Engineering & Technology",
      quizAnswers: {
        "Preferred region": "Bengaluru (Karnataka) — Vidya",
        "Annual tuition budget": "₹1–3 lakh",
        "Preferred callback slot": "Afternoon (1 PM – 4 PM)",
      },
    });
    expect(await screen.findByText("Your request is on its way.")).toBeInTheDocument();
  });
});
