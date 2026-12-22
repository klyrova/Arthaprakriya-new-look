import * as Dialog from "@radix-ui/react-dialog";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Phone, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import { counsellors } from "@/lib/counsellors";
import { submitAdvisorEnquiry } from "@/lib/enquiries.functions";
import { enquirySchema } from "@/lib/enquiry-schema";

type AdvisorPresentation = "dialog" | "page";

type OpenOptions = {
  college?: string;
  city?: string;
  quizAnswers?: Record<string, string>;
  onSubmitted?: () => void;
  presentation?: AdvisorPresentation;
};

const AdvisorFormContext = createContext<(options?: OpenOptions) => void>(() => undefined);
type Values = typeof emptyValues;
type Field = keyof Values;
type FormPageContext = {
  values: Values;
  errors: Partial<Record<Field, string>>;
  failed: boolean;
  sent: boolean;
  isPending: boolean;
  updateField: (field: Field, value: string) => void;
  setField: (field: Field) => (event: { target: { value: string } }) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};
const AdvisorFormPageContext = createContext<FormPageContext | null>(null);

// Any button can call this to open the "Talk to an advisor" form.
export function useAdvisorForm() {
  return useContext(AdvisorFormContext);
}

const interests = [
  "Engineering & Technology",
  "Business & Management",
  "Medicine & Healthcare",
  "Design & Creative Arts",
  "Law & Public Policy",
  "Arts & Humanities",
  "Not sure yet",
];

const emptyValues = {
  name: "",
  phone: "",
  email: "",
  interest: "",
  message: "",
  region: "",
  budget: "",
  callbackSlot: "",
  trap: "",
};

export function AdvisorFormProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<OpenOptions>({});
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  const submit = useServerFn(submitAdvisorEnquiry);
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (result) => {
      if (!result.ok) return setFailed(true);
      setSent(true);
      setValues(emptyValues);
      options.onSubmitted?.();
    },
    onError: () => setFailed(true),
  });

  const openForm = useCallback((next: OpenOptions = {}) => {
    setOptions(next);
    setSent(false);
    setFailed(false);
    setErrors({});
    setValues({
      ...emptyValues,
      interest: next.quizAnswers?.["Study area"] ?? "",
      region: "",
      budget: next.quizAnswers?.["Annual tuition budget"] ?? "",
      callbackSlot: next.presentation === "page" ? "Morning (10 AM – 1 PM)" : "",
      message: next.college
        ? `I need More Information about ${next.college}${next.city ? `, ${next.city}` : ""}`
        : "",
    });
    setOpen(next.presentation !== "page");
  }, []);

  const updateField = (field: Field, value: string) =>
    setValues((current) => ({ ...current, [field]: value }));

  const setField = (field: Field) => (event: { target: { value: string } }) =>
    updateField(field, event.target.value);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (mutation.isPending) return;
    setFailed(false);

    const pageErrors: Partial<Record<Field, string>> = {};
    if (options.presentation === "page") {
      if (!values.region.trim()) pageErrors.region = "Choose your preferred region.";
      if (!values.interest.trim()) pageErrors.interest = "Choose a study area.";
      if (Object.keys(pageErrors).length > 0) {
        setErrors(pageErrors);
        return;
      }
    }

    const { region, budget, callbackSlot, ...enquiryValues } = values;
    const pageAnswers = {
      ...(region ? { "Preferred region": region } : {}),
      ...(budget ? { "Annual tuition budget": budget } : {}),
      ...(callbackSlot ? { "Preferred callback slot": callbackSlot } : {}),
    };
    const input = {
      ...enquiryValues,
      ...(options.college ? { college: options.college } : {}),
      ...(Object.keys({ ...options.quizAnswers, ...pageAnswers }).length
        ? { quizAnswers: { ...options.quizAnswers, ...pageAnswers } }
        : {}),
    };
    const parsed = enquirySchema.safeParse(input);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = pageErrors;
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && field in emptyValues && !next[field as Field])
          next[field as Field] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: input });
  };

  const contextValue = useMemo(() => openForm, [openForm]);
  const pageContextValue: FormPageContext = {
    values,
    errors,
    failed,
    sent,
    isPending: mutation.isPending,
    updateField,
    setField,
    onSubmit,
  };

  return (
    <AdvisorFormContext.Provider value={contextValue}>
      <AdvisorFormPageContext.Provider value={pageContextValue}>
        {children}
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Portal>
            <Dialog.Overlay className="adv-overlay" />
            <Dialog.Content className="adv-dialog">
              <div className="adv-sheet-handle" aria-hidden="true" />
              <Dialog.Close className="adv-close" aria-label="Close form">
                <X size={18} />
              </Dialog.Close>
              {sent ? (
                <div className="adv-success">
                  <span className="adv-success-icon">
                    <CheckCircle2 size={26} />
                  </span>
                  <Dialog.Title className="adv-title">
                    Thank you. Your enquiry is with us.
                  </Dialog.Title>
                  <Dialog.Description className="adv-desc">
                    An advisor will get in touch with you on the phone number you shared.
                  </Dialog.Description>
                  <Dialog.Close className="button-primary adv-submit">Done</Dialog.Close>
                </div>
              ) : (
                <>
                  <span className="adv-kicker">TALK TO AN ADVISOR</span>
                  <Dialog.Title className="adv-title">
                    Let&rsquo;s find your <em>right fit.</em>
                  </Dialog.Title>
                  <Dialog.Description className="adv-desc">
                    {options.college
                      ? `Share your details and an advisor will contact you about ${options.college}${options.city ? `, ${options.city}` : ""}.`
                      : "Share your details and an advisor will contact you."}
                  </Dialog.Description>
                  <form className="adv-form" onSubmit={onSubmit} noValidate>
                    <div className="adv-field">
                      <label htmlFor="adv-name">Full name</label>
                      <input
                        id="adv-name"
                        name="name"
                        autoComplete="name"
                        maxLength={100}
                        value={values.name}
                        onChange={setField("name")}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "adv-name-error" : undefined}
                      />
                      {errors.name && (
                        <p id="adv-name-error" className="adv-error">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div className="adv-field">
                      <label htmlFor="adv-phone">Phone number</label>
                      <input
                        id="adv-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={20}
                        placeholder="+91"
                        value={values.phone}
                        onChange={setField("phone")}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "adv-phone-error" : undefined}
                      />
                      {errors.phone && (
                        <p id="adv-phone-error" className="adv-error">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div className="adv-field">
                      <label htmlFor="adv-email">
                        Email <span>Optional</span>
                      </label>
                      <input
                        id="adv-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        maxLength={255}
                        value={values.email}
                        onChange={setField("email")}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "adv-email-error" : undefined}
                      />
                      {errors.email && (
                        <p id="adv-email-error" className="adv-error">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div className="adv-field">
                      <label htmlFor="adv-interest">
                        Interested in <span>Optional</span>
                      </label>
                      <select
                        id="adv-interest"
                        name="interest"
                        value={values.interest}
                        onChange={setField("interest")}
                      >
                        <option value="">Choose an area</option>
                        {interests.map((interest) => (
                          <option key={interest}>{interest}</option>
                        ))}
                      </select>
                    </div>
                    <div className="adv-field adv-wide">
                      <label htmlFor="adv-message">
                        Your question <span>Optional</span>
                      </label>
                      <textarea
                        id="adv-message"
                        name="message"
                        rows={3}
                        maxLength={1000}
                        value={values.message}
                        onChange={setField("message")}
                        aria-invalid={Boolean(errors.message)}
                      />
                      {errors.message && <p className="adv-error">{errors.message}</p>}
                    </div>
                    <div className="adv-trap" aria-hidden="true">
                      <label htmlFor="adv-company">Company</label>
                      <input
                        id="adv-company"
                        name="company"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.trap}
                        onChange={setField("trap")}
                      />
                    </div>
                    {failed && (
                      <p className="adv-error adv-wide" role="alert">
                        We could not send your enquiry. Please try again.
                      </p>
                    )}
                    <button
                      type="submit"
                      className="button-primary adv-submit adv-wide"
                      disabled={mutation.isPending}
                    >
                      {mutation.isPending ? "Sending…" : "Request a call back"}{" "}
                      <ArrowRight size={16} />
                    </button>
                  </form>
                </>
              )}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </AdvisorFormPageContext.Provider>
    </AdvisorFormContext.Provider>
  );
}

export function AdvisorCounsellingPage({ onDone }: { onDone: () => void }) {
  const form = useContext(AdvisorFormPageContext);
  if (!form) throw new Error("AdvisorCounsellingPage must be used within AdvisorFormProvider.");

  const selectedAdvisor =
    counsellors.find((advisor) => advisor.option === form.values.region) ?? counsellors[0];
  const fieldError = (field: Field, id: string) =>
    form.errors[field] ? (
      <p className="adv-error" id={id}>
        {form.errors[field]}
      </p>
    ) : null;

  return (
    <main className="counselling-page">
      <header className="counselling-intro">
        <p className="counselling-kicker">FREE, PERSONAL ADMISSION GUIDANCE</p>
        <h1>
          Your next step,
          <br />
          <em>made clearer.</em>
        </h1>
        <p className="counselling-intro-copy">
          Tell us what you&rsquo;re looking for. A regional advisor will help you explore the right
          courses, colleges, and next steps.
        </p>
      </header>

      <div className="counselling-layout">
        <section className="counselling-form-card" aria-labelledby="counselling-form-title">
          {form.sent ? (
            <div className="counselling-success" role="status">
              <span className="counselling-success-icon">
                <CheckCircle2 size={26} />
              </span>
              <h2 id="counselling-form-title">Your request is on its way.</h2>
              <p>An advisor will call you on the number you shared to plan your next steps.</p>
              <button type="button" className="button-primary" onClick={onDone}>
                Back to exploring <ArrowRight size={16} />
              </button>
            </div>
          ) : (
            <>
              <div className="counselling-form-heading">
                <span>01</span>
                <div>
                  <h2 id="counselling-form-title">Let&rsquo;s get to know you</h2>
                  <p>We&rsquo;ll connect you with an advisor who knows your region.</p>
                </div>
              </div>
              <form className="counselling-form" onSubmit={form.onSubmit} noValidate>
                <div className="counselling-field">
                  <label htmlFor="counselling-name">Full name</label>
                  <input
                    id="counselling-name"
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    placeholder="Your name"
                    value={form.values.name}
                    onChange={form.setField("name")}
                    aria-invalid={Boolean(form.errors.name)}
                    aria-describedby={form.errors.name ? "counselling-name-error" : undefined}
                  />
                  {fieldError("name", "counselling-name-error")}
                </div>
                <div className="counselling-field">
                  <label htmlFor="counselling-phone">Phone number</label>
                  <input
                    id="counselling-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    maxLength={20}
                    placeholder="+91 98765 43210"
                    value={form.values.phone}
                    onChange={form.setField("phone")}
                    aria-invalid={Boolean(form.errors.phone)}
                    aria-describedby={form.errors.phone ? "counselling-phone-error" : undefined}
                  />
                  {fieldError("phone", "counselling-phone-error")}
                </div>
                <div className="counselling-field counselling-email">
                  <label htmlFor="counselling-email">
                    Email <span>Optional</span>
                  </label>
                  <input
                    id="counselling-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={255}
                    placeholder="you@example.com"
                    value={form.values.email}
                    onChange={form.setField("email")}
                    aria-invalid={Boolean(form.errors.email)}
                    aria-describedby={form.errors.email ? "counselling-email-error" : undefined}
                  />
                  {fieldError("email", "counselling-email-error")}
                </div>
                <div className="counselling-field">
                  <label htmlFor="counselling-region">Preferred region</label>
                  <select
                    id="counselling-region"
                    name="region"
                    value={form.values.region}
                    onChange={form.setField("region")}
                    aria-invalid={Boolean(form.errors.region)}
                    aria-describedby={form.errors.region ? "counselling-region-error" : undefined}
                  >
                    <option value="">Choose your region</option>
                    {counsellors.map((advisor) => (
                      <option key={advisor.option} value={advisor.option}>
                        {advisor.option}
                      </option>
                    ))}
                  </select>
                  {fieldError("region", "counselling-region-error")}
                </div>
                <div className="counselling-field">
                  <label htmlFor="counselling-interest">What would you like to study?</label>
                  <select
                    id="counselling-interest"
                    name="interest"
                    value={form.values.interest}
                    onChange={form.setField("interest")}
                    aria-invalid={Boolean(form.errors.interest)}
                    aria-describedby={
                      form.errors.interest ? "counselling-interest-error" : undefined
                    }
                  >
                    <option value="">Choose a study area</option>
                    {interests.map((interest) => (
                      <option key={interest}>{interest}</option>
                    ))}
                  </select>
                  {fieldError("interest", "counselling-interest-error")}
                </div>
                <div className="counselling-field counselling-budget">
                  <label htmlFor="counselling-budget">Annual tuition budget</label>
                  <select
                    id="counselling-budget"
                    name="budget"
                    value={form.values.budget}
                    onChange={form.setField("budget")}
                  >
                    <option value="">Choose a budget</option>
                    <option>Under ₹1 lakh</option>
                    <option>₹1–3 lakh</option>
                    <option>₹3–5 lakh</option>
                    <option>₹5 lakh+</option>
                  </select>
                </div>
                <fieldset className="counselling-slots">
                  <legend>Best time to call</legend>
                  <div className="counselling-slot-options">
                    {[
                      "Morning (10 AM – 1 PM)",
                      "Afternoon (1 PM – 4 PM)",
                      "Evening (4 PM – 7 PM)",
                    ].map((slot) => (
                      <label
                        className={form.values.callbackSlot === slot ? "is-selected" : ""}
                        key={slot}
                      >
                        <input
                          type="radio"
                          name="callbackSlot"
                          value={slot}
                          checked={form.values.callbackSlot === slot}
                          onChange={form.setField("callbackSlot")}
                        />
                        {slot}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="counselling-field counselling-wide">
                  <label htmlFor="counselling-message">
                    Anything you&rsquo;d like us to know? <span>Optional</span>
                  </label>
                  <textarea
                    id="counselling-message"
                    name="message"
                    rows={3}
                    maxLength={1000}
                    placeholder="Questions, target colleges, or anything else..."
                    value={form.values.message}
                    onChange={form.setField("message")}
                    aria-invalid={Boolean(form.errors.message)}
                    aria-describedby={form.errors.message ? "counselling-message-error" : undefined}
                  />
                  {fieldError("message", "counselling-message-error")}
                </div>
                <div className="adv-trap" aria-hidden="true">
                  <label htmlFor="counselling-company">Company</label>
                  <input
                    id="counselling-company"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.values.trap}
                    onChange={form.setField("trap")}
                  />
                </div>
                {form.failed && (
                  <p className="adv-error counselling-wide" role="alert">
                    We could not send your request. Please try again.
                  </p>
                )}
                <button
                  type="submit"
                  className="button-primary counselling-submit counselling-wide"
                  disabled={form.isPending}
                >
                  {form.isPending ? "Sending your request…" : "Request free counselling"}
                  <ArrowRight size={17} />
                </button>
                <p className="counselling-privacy counselling-wide">
                  No spam, ever. Your details are only shared with your advisor.
                </p>
              </form>
            </>
          )}
        </section>

        <aside className="counselling-advisor-card" aria-label="Your regional counselling team">
          <div className="counselling-advisor-topline">
            <MapPin size={16} aria-hidden="true" />
            <span>HERE WHEN YOU NEED US</span>
          </div>
          <h2>
            Real people.
            <br />
            Local knowledge.
          </h2>
          <p className="counselling-advisor-intro">
            Speak directly with advisors who understand the colleges and admission process in your
            region.
          </p>
          <div className="counselling-advisor-list">
            {counsellors.map((advisor) => (
              <div className="counselling-advisor" key={advisor.name}>
                <img src={advisor.image} alt="" />
                <div>
                  <strong>{advisor.name}</strong>
                  <span>{advisor.location}</span>
                </div>
                <span className="counselling-advisor-region">{advisor.state}</span>
              </div>
            ))}
          </div>
          <div className="counselling-direct">
            <p>Prefer to talk now?</p>
            <strong>Message or call your regional advisor directly.</strong>
            <div className="counselling-contact-actions">
              <a
                className="counselling-whatsapp"
                href={`https://wa.me/91${selectedAdvisor.phone}?text=${encodeURIComponent("Hi, I would like free admission counselling.")}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} aria-hidden="true" /> WhatsApp
              </a>
              <a className="counselling-call" href={`tel:+91${selectedAdvisor.phone}`}>
                <Phone size={17} aria-hidden="true" /> Call now
              </a>
            </div>
          </div>
          <p className="counselling-advisor-footnote">
            <CheckCircle2 size={15} aria-hidden="true" /> Free guidance, no obligation.
          </p>
        </aside>
      </div>
    </main>
  );
}
