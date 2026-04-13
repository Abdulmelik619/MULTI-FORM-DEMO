"use client";

import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const steps = [
  { title: "Personal Info", subtitle: "Tell us who you are" },
  { title: "Details", subtitle: "Share a way to reach you" },
  { title: "Confirmation", subtitle: "Review everything before you finish" },
];

const initialFormState: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateStep(step: number, values: FormState) {
  const errors: FormErrors = {};

  if (step === 1 || step === 3) {
    if (!values.name.trim()) {
      errors.name = "Name is required.";
    }

    if (!values.email.trim()) {
      errors.email = "Email is required.";
    } else if (!emailPattern.test(values.email.trim())) {
      errors.email = "Enter a valid email address.";
    }
  }

  if (step === 2 || step === 3) {
    if (!values.phone.trim()) {
      errors.phone = "Phone number is required.";
    }

    if (!values.message.trim()) {
      errors.message = "Message is required.";
    }
  }

  return errors;
}

function fieldClassName(hasError: boolean) {
  return [
    "mt-2 w-full rounded-2xl border bg-slate-50 px-4 py-3 text-slate-900 outline-none transition",
    "placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-200",
    hasError
      ? "border-rose-300 focus:border-rose-400 focus:ring-rose-100"
      : "border-slate-200 focus:border-slate-300",
  ].join(" ");
}

export default function Home() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isStepValid =
    Object.keys(validateStep(currentStep, formData)).length === 0;

  const updateField = (field: keyof FormState, value: string) => {
    setFormData((previous) => ({ ...previous, [field]: value }));
    setIsSubmitted(false);
    setErrors((previous) => {
      const nextErrors = { ...previous };

      if (field in nextErrors) {
        delete nextErrors[field];
      }

      return nextErrors;
    });
  };

  const goToNextStep = () => {
    const nextErrors = validateStep(currentStep, formData);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setCurrentStep((previous) => Math.min(previous + 1, steps.length));
  };

  const goToPreviousStep = () => {
    setErrors({});
    setIsSubmitted(false);
    setCurrentStep((previous) => Math.max(previous - 1, 1));
  };

  const handleConfirm = () => {
    const nextErrors = validateStep(3, formData);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setCurrentStep(1);
      return;
    }

    setErrors({});
    setIsSubmitted(true);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,#f8fafc_0%,#eef2ff_35%,#e2e8f0_100%)] px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-amber-200/40 blur-3xl" />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-3xl items-center justify-center">
        <section className="w-full rounded-4xl border border-white/70 bg-white/85 p-6 shadow-[0_30px_90px_rgba(15,23,42,0.14)] backdrop-blur sm:p-8">
          <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6">
            <div className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              Simple multi-step form
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Get in touch in three steps
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                A clean, responsive checkout-style flow with client-side
                validation, smooth transitions, and a final review screen.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {steps.map((step, index) => {
                const stepNumber = index + 1;
                const isActive = stepNumber === currentStep;
                const isDone = stepNumber < currentStep;

                return (
                  <div
                    key={step.title}
                    className={`rounded-2xl border px-4 py-3 transition ${
                      isActive
                        ? "border-slate-900 bg-slate-900 text-white"
                        : isDone
                          ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                          : "border-slate-200 bg-slate-50 text-slate-500"
                    }`}
                  >
                    <div className="text-xs font-semibold uppercase tracking-[0.2em]">
                      Step {stepNumber}
                    </div>
                    <div className="mt-1 font-medium">{step.title}</div>
                    <div
                      className={`mt-1 text-sm ${isActive ? "text-slate-200" : "text-current/75"}`}
                    >
                      {step.subtitle}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative min-h-105">
            <div key={currentStep} className="animate-step-enter space-y-6">
              {currentStep === 1 && (
                <div className="grid gap-5">
                  <div>
                    <label
                      className="text-sm font-medium text-slate-700"
                      htmlFor="name"
                    >
                      Full name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={(event) =>
                        updateField("name", event.target.value)
                      }
                      className={fieldClassName(Boolean(errors.name))}
                      placeholder="Jane Doe"
                    />
                    {errors.name ? (
                      <p className="mt-2 text-sm text-rose-600">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      className="text-sm font-medium text-slate-700"
                      htmlFor="email"
                    >
                      Email address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                      className={fieldClassName(Boolean(errors.email))}
                      placeholder="jane@example.com"
                    />
                    {errors.email ? (
                      <p className="mt-2 text-sm text-rose-600">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="grid gap-5">
                  <div>
                    <label
                      className="text-sm font-medium text-slate-700"
                      htmlFor="phone"
                    >
                      Phone number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(event) =>
                        updateField("phone", event.target.value)
                      }
                      className={fieldClassName(Boolean(errors.phone))}
                      placeholder="(555) 123-4567"
                    />
                    {errors.phone ? (
                      <p className="mt-2 text-sm text-rose-600">
                        {errors.phone}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      className="text-sm font-medium text-slate-700"
                      htmlFor="message"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={(event) =>
                        updateField("message", event.target.value)
                      }
                      className={fieldClassName(Boolean(errors.message))}
                      placeholder="Tell us a little about your project or question..."
                    />
                    {errors.message ? (
                      <p className="mt-2 text-sm text-rose-600">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="grid gap-6">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-950">
                      Review your information
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Confirm the details below. You can go back to make edits
                      before finishing.
                    </p>
                  </div>

                  <div className="grid gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2">
                    <SummaryRow label="Full name" value={formData.name} />
                    <SummaryRow label="Email" value={formData.email} />
                    <SummaryRow label="Phone" value={formData.phone} />
                    <SummaryRow
                      label="Message"
                      value={formData.message}
                      fullWidth
                    />
                  </div>

                  {isSubmitted ? (
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                      Submitted successfully. This demo does not send data
                      anywhere, so the summary above is your final confirmation.
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-slate-500">
              {currentStep < 3 ? `Step ${currentStep} of 3` : "Final review"}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={goToPreviousStep}
                  className="inline-flex h-12 items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  Back
                </button>
              ) : null}

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={goToNextStep}
                  disabled={!isStepValid}
                  className="inline-flex h-12 items-center justify-center rounded-2xl bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="inline-flex h-12 items-center justify-center rounded-2xl bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  {isSubmitted ? "Confirmed" : "Confirm & finish"}
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function SummaryRow({
  label,
  value,
  fullWidth = false,
}: {
  label: string;
  value: string;
  fullWidth?: boolean;
}) {
  return (
    <div className={fullWidth ? "sm:col-span-2" : ""}>
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
        {label}
      </div>
      <div className="mt-2 min-h-12 rounded-2xl border border-white bg-white px-4 py-3 text-sm leading-6 text-slate-900 shadow-sm">
        {value || "—"}
      </div>
    </div>
  );
}
