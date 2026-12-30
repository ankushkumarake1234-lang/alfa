"use client";

import { useRef, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { COMPANY } from "@/config/company";
import { Button } from "@/components/ui/Button";
import { FormField } from "./FormField";
import { TextInput } from "./TextInput";
import { TextArea } from "./TextArea";
import { SelectField } from "./SelectField";
import { CheckboxField } from "./CheckboxField";
import { FormStatusBanner } from "./FormStatusBanner";

type FieldErrors = Partial<Record<"name" | "phone" | "email" | "service" | "message", string>>;

const SERVICE_OPTIONS = COMPANY.services.map((service) => ({
  value: service.id,
  label: service.title,
}));

export function ContactEnquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validateField = (
    field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
  ): string | undefined => {
    const name = field.name as keyof FieldErrors;
    if (!field.checkValidity()) {
      if (name === "name") return "Please enter your full name.";
      if (name === "phone") return "Please enter a valid contact phone number.";
      if (name === "email")
        return "Enter an email address in the format name@company.com.";
      if (name === "service") return "Please select a service category.";
      if (name === "message")
        return "Please describe your tooling or machining requirement (at least 10 characters).";
    }
    return undefined;
  };

  const handleBlur = (
    event: React.FocusEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const field = event.target;
    const key = field.name as keyof FieldErrors;
    if (!["name", "phone", "email", "service", "message"].includes(key)) return;
    if (!field.value) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
      return;
    }
    const message = validateField(field);
    setErrors((prev) => ({ ...prev, [key]: message }));
  };

  const handleInput = (
    event: React.FormEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const field = event.currentTarget;
    const key = field.name as keyof FieldErrors;
    if (errors[key] && field.checkValidity()) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const nextErrors: FieldErrors = {};
    const fields = form.querySelectorAll<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >("input[name], select[name], textarea[name]");

    let firstInvalid: HTMLElement | null = null;

    fields.forEach((field) => {
      const key = field.name as keyof FieldErrors;
      if (!["name", "phone", "email", "service", "message"].includes(key)) {
        return;
      }
      const message = validateField(field);
      if (message) {
        nextErrors[key] = message;
        if (!firstInvalid) firstInvalid = field;
      }
    });

    setErrors(nextErrors);

    if (firstInvalid) {
      setSubmitted(false);
      (firstInvalid as HTMLElement).focus();
      return;
    }

    setSubmitted(true);
    form.reset();
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="enquiry-form-heading"
      className="space-y-6"
    >
      <div className="space-y-1">
        <h2
          id="enquiry-form-heading"
          className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-white sm:text-3xl"
        >
          Project Enquiry Form
        </h2>
        <p className="text-sm text-metallic-silver">
          Frontend-only accessible form component prepared for Phase 2. No
          submissions are stored or transmitted yet.
        </p>
      </div>

      {submitted ? (
        <FormStatusBanner
          tone="success"
          title="Form validation passed (frontend preview only)."
          description="Backend submission and Google Sheets integration are intentionally not enabled in Phase 1. Please contact ALFA Engineering directly via phone or email for live enquiries."
        />
      ) : (
        <FormStatusBanner
          tone="info"
          title="Preview mode — no backend connected"
          description="Use this accessible form to test validation. For immediate enquiries, please call +91 9325479845 or email alphaengineering49@gmail.com."
        />
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id="enquiry-name"
          label="Full Name"
          required
          errorMessage={errors.name}
        >
          <TextInput
            id="enquiry-name"
            name="name"
            autoComplete="name"
            enterKeyHint="next"
            required
            placeholder="Your full name"
            hasError={Boolean(errors.name)}
            errorId="enquiry-name-error"
            onBlur={handleBlur}
            onInput={handleInput}
          />
        </FormField>

        <FormField
          id="enquiry-phone"
          label="Phone Number"
          required
          hint="Include country code if outside India"
          errorMessage={errors.phone}
        >
          <TextInput
            id="enquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            required
            pattern="[0-9+\-\s()]{7,20}"
            placeholder="+91 98XXXXXXXX"
            hasError={Boolean(errors.phone)}
            hintId="enquiry-phone-hint"
            errorId="enquiry-phone-error"
            onBlur={handleBlur}
            onInput={handleInput}
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField
          id="enquiry-email"
          label="Email Address"
          required
          hint="Format: name@company.com"
          errorMessage={errors.email}
        >
          <TextInput
            id="enquiry-email"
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
            hintId="enquiry-email-hint"
            errorId="enquiry-email-error"
            onBlur={handleBlur}
            onInput={handleInput}
          />
        </FormField>

        <FormField
          id="enquiry-service"
          label="Service Required"
          required
          errorMessage={errors.service}
        >
          <SelectField
            id="enquiry-service"
            name="service"
            required
            placeholder="Select a service"
            options={SERVICE_OPTIONS}
            hasError={Boolean(errors.service)}
            errorId="enquiry-service-error"
            onBlur={handleBlur}
            onChange={handleInput}
          />
        </FormField>
      </div>

      <FormField
        id="enquiry-message"
        label="Requirement Details"
        required
        hint="Outline component type, expected material, or drawing availability"
        errorMessage={errors.message}
      >
        <TextArea
          id="enquiry-message"
          name="message"
          required
          minLength={10}
          placeholder="Describe your tooling or precision machining requirement..."
          hasError={Boolean(errors.message)}
          hintId="enquiry-message-hint"
          errorId="enquiry-message-error"
          onBlur={handleBlur}
          onInput={handleInput}
        />
      </FormField>

      <fieldset className="border-t border-metallic-silver/15 pt-4">
        <legend className="visually-hidden">Contact preferences</legend>
        <CheckboxField
          id="enquiry-callback"
          name="requestCallback"
          label="I prefer a direct phone callback regarding this enquiry."
        />
      </fieldset>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Button type="submit" variant="primary" size="lg">
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Validate Enquiry</span>
        </Button>
        <Button href={COMPANY.email.href} variant="outline" size="lg" external>
          Email Directly
        </Button>
      </div>
    </form>
  );
}
