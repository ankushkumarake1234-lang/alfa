"use client";

import { useRef, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { COMPANY } from "@/config/company";
import { Button } from "@/components/ui/Button";
import { FormField } from "./FormField";
import { TextInput } from "./TextInput";
import { TextArea } from "./TextArea";
import { SelectField } from "./SelectField";
import { FormStatusBanner } from "./FormStatusBanner";

type QuoteFieldKey =
  | "customerName"
  | "companyName"
  | "email"
  | "phone"
  | "requiredService"
  | "requirements";

type FieldErrors = Partial<Record<QuoteFieldKey, string>>;

const QUOTE_KEYS: readonly QuoteFieldKey[] = [
  "customerName",
  "companyName",
  "email",
  "phone",
  "requiredService",
  "requirements",
];

const SERVICE_OPTIONS = COMPANY.services.map((service) => ({
  value: service.id,
  label: service.title,
}));

export function QuoteRequestForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [validated, setValidated] = useState(false);

  const validateField = (
    field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
  ): string | undefined => {
    const key = field.name as QuoteFieldKey;
    if (!field.checkValidity()) {
      if (key === "customerName") return "Please enter your name.";
      if (key === "companyName") return "Please enter your company name.";
      if (key === "email")
        return "Enter a valid email address in the format name@company.com.";
      if (key === "phone") return "Please enter a valid phone number.";
      if (key === "requiredService") return "Please select the required service.";
      if (key === "requirements")
        return "Please describe your project requirements (at least 10 characters).";
    }
    return undefined;
  };

  const handleBlur = (
    event: React.FocusEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const field = event.target;
    const key = field.name as QuoteFieldKey;
    if (!QUOTE_KEYS.includes(key)) return;
    if (!field.value) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
      return;
    }
    setErrors((prev) => ({ ...prev, [key]: validateField(field) }));
  };

  const handleInput = (
    event: React.FormEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const field = event.currentTarget;
    const key = field.name as QuoteFieldKey;
    setValidated(false);
    if (errors[key] && field.checkValidity()) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const nextErrors: FieldErrors = {};
    let firstInvalid: HTMLElement | null = null;

    form
      .querySelectorAll<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >("input[name], select[name], textarea[name]")
      .forEach((field) => {
        const key = field.name as QuoteFieldKey;
        if (!QUOTE_KEYS.includes(key)) return;
        const message = validateField(field);
        if (message) {
          nextErrors[key] = message;
          if (!firstInvalid) firstInvalid = field;
        }
      });

    setErrors(nextErrors);

    if (firstInvalid) {
      setValidated(false);
      (firstInvalid as HTMLElement).focus();
      return;
    }

    // Do NOT clear form or show a success checkmark — backend submission is not integrated.
    setValidated(true);
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="quote-form-heading"
      className="space-y-5"
    >
      <h3 id="quote-form-heading" className="visually-hidden">
        Request a Quotation Form
      </h3>

      {validated ? (
        <FormStatusBanner
          tone="info"
          title="Validation passed — enquiry was NOT sent"
          description="Your inputs are preserved below, but no backend or spreadsheet integration is enabled yet. Please call +91 9325479845, message on WhatsApp, or email alphaengineering49@gmail.com to send this quotation request."
        />
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id="quote-customer-name"
          label="Customer Name"
          required
          errorMessage={errors.customerName}
        >
          <TextInput
            id="quote-customer-name"
            name="customerName"
            autoComplete="name"
            enterKeyHint="next"
            required
            placeholder="Full name"
            hasError={Boolean(errors.customerName)}
            errorId="quote-customer-name-error"
            onBlur={handleBlur}
            onInput={handleInput}
          />
        </FormField>

        <FormField
          id="quote-company-name"
          label="Company Name"
          required
          errorMessage={errors.companyName}
        >
          <TextInput
            id="quote-company-name"
            name="companyName"
            autoComplete="organization"
            enterKeyHint="next"
            required
            placeholder="Organization or firm"
            hasError={Boolean(errors.companyName)}
            errorId="quote-company-name-error"
            onBlur={handleBlur}
            onInput={handleInput}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id="quote-email"
          label="Email"
          required
          hint="Format: name@company.com"
          errorMessage={errors.email}
        >
          <TextInput
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            required
            placeholder="you@company.com"
            hasError={Boolean(errors.email)}
            hintId="quote-email-hint"
            errorId="quote-email-error"
            onBlur={handleBlur}
            onInput={handleInput}
          />
        </FormField>

        <FormField
          id="quote-phone"
          label="Phone"
          required
          hint="Include country code if outside India"
          errorMessage={errors.phone}
        >
          <TextInput
            id="quote-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            required
            pattern="[0-9+\-\s()]{7,20}"
            placeholder="+91 98XXXXXXXX"
            hasError={Boolean(errors.phone)}
            hintId="quote-phone-hint"
            errorId="quote-phone-error"
            onBlur={handleBlur}
            onInput={handleInput}
          />
        </FormField>
      </div>

      <FormField
        id="quote-service"
        label="Required Service"
        required
        errorMessage={errors.requiredService}
      >
        <SelectField
          id="quote-service"
          name="requiredService"
          required
          placeholder="Select a manufacturing service"
          options={SERVICE_OPTIONS}
          hasError={Boolean(errors.requiredService)}
          errorId="quote-service-error"
          onBlur={handleBlur}
          onChange={handleInput}
        />
      </FormField>

      <FormField
        id="quote-requirements"
        label="Project Requirements"
        required
        hint="Share material, approximate quantity, or drawing availability"
        errorMessage={errors.requirements}
      >
        <TextArea
          id="quote-requirements"
          name="requirements"
          required
          minLength={10}
          rows={4}
          placeholder="Describe your tooling or precision machining requirement..."
          hasError={Boolean(errors.requirements)}
          hintId="quote-requirements-hint"
          errorId="quote-requirements-error"
          onBlur={handleBlur}
          onInput={handleInput}
        />
      </FormField>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="primary" size="lg">
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Validate Quotation Request</span>
        </Button>
        <p className="text-xs text-metallic-silver">
          Frontend validation only — nothing is sent or stored.
        </p>
      </div>
    </form>
  );
}
