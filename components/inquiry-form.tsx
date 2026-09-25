"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { validateInquiry, type FieldErrors } from "@/lib/inquiry";
import { buyerTypes, inquiryNotConfiguredMessage, phoneDisplay, phoneHref, salesEmail } from "@/lib/site";

type FormValues = {
  name: string;
  business: string;
  email: string;
  phone: string;
  buyerType: string;
  crops: string;
  volume: string;
  area: string;
  message: string;
  companyWebsite: string;
};

const emptyValues: FormValues = {
  name: "",
  business: "",
  email: "",
  phone: "",
  buyerType: "",
  crops: "",
  volume: "",
  area: "",
  message: "",
  companyWebsite: "",
};

export function InquiryForm() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const confirmationRef = useRef<HTMLHeadingElement>(null);
  const honeypotId = useId();

  function update(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateInquiry(values);
    if (!validation.ok) {
      setErrors(validation.errors);
      setStatusMessage("Fix the highlighted fields before sending.");
      return;
    }

    setErrors({});
    setPending(true);
    setStatusMessage("Sending inquiry.");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });
      const payload: unknown = await response.json();
      if (!response.ok) {
        const serverErrors = readErrors(payload);
        if (serverErrors) {
          setErrors(serverErrors);
          setStatusMessage("Fix the highlighted fields before sending.");
          return;
        }
        throw new Error("Inquiry was not accepted.");
      }

      const message = readMessage(payload) ?? inquiryNotConfiguredMessage;
      setDoneMessage(message);
      setStatusMessage(message);
      queueMicrotask(() => {
        confirmationRef.current?.focus();
      });
    } catch {
      setStatusMessage(
        `The inquiry did not go through. Email ${salesEmail} or call ${phoneDisplay}.`,
      );
    } finally {
      setPending(false);
    }
  }

  if (doneMessage) {
    return (
      <div className="border border-line p-6">
        <h2 ref={confirmationRef} tabIndex={-1} className="text-[1.75rem] outline-none">
          Inquiry accepted
        </h2>
        <p className="measure mt-4">{doneMessage}</p>
        <p className="mt-4">
          <a href={`mailto:${salesEmail}`}>{salesEmail}</a>
          {" · "}
          <a href={phoneHref}>{phoneDisplay}</a>
        </p>
      </div>
    );
  }

  const errorEntries = Object.entries(errors).filter((entry): entry is [string, string] => {
    return typeof entry[1] === "string" && entry[1].length > 0;
  });

  return (
    <form className="grid gap-5" onSubmit={onSubmit} noValidate aria-busy={pending}>
      <p className="text-sm text-muted">Required fields are marked.</p>
      <div role="status" aria-live="polite" className="sr-only">
        {statusMessage}
      </div>
      {errorEntries.length > 0 ? (
        <div role="alert" className="border border-clay px-4 py-3">
          <p className="font-semibold">Fix the highlighted fields.</p>
          <ul className="mt-2 list-disc pl-5">
            {errorEntries.map(([field, message]) => (
              <li key={field}>
                <a href={`#${field}`}>{message}</a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid gap-5 md:grid-cols-2">
        <Field id="name" label="Name" required error={errors.name}>
          {(props) => (
            <input
              {...props}
              className="field"
              autoComplete="name"
              value={values.name}
              onChange={(event) => {
                update("name", event.target.value);
              }}
            />
          )}
        </Field>
        <Field id="business" label="Business" required error={errors.business}>
          {(props) => (
            <input
              {...props}
              className="field"
              autoComplete="organization"
              value={values.business}
              onChange={(event) => {
                update("business", event.target.value);
              }}
            />
          )}
        </Field>
        <Field id="email" label="Email" required error={errors.email}>
          {(props) => (
            <input
              {...props}
              className="field"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={values.email}
              onChange={(event) => {
                update("email", event.target.value);
              }}
            />
          )}
        </Field>
        <Field id="phone" label="Phone" error={errors.phone} hint="Optional.">
          {(props) => (
            <input
              {...props}
              className="field"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              value={values.phone}
              onChange={(event) => {
                update("phone", event.target.value);
              }}
            />
          )}
        </Field>
      </div>

      <Field id="buyerType" label="Buyer type" required nativeRequired={false} error={errors.buyerType}>
        {(props) => (
          <select
            {...props}
            className="field"
            value={values.buyerType}
            onChange={(event) => {
              update("buyerType", event.target.value);
            }}
          >
            <option value="">Select a buyer type</option>
            {buyerTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        )}
      </Field>

      <Field
        id="crops"
        label="Crops"
        required
        error={errors.crops}
        hint="Name what you want from the rotation, or ask what is packing. This form does not quote a price."
      >
        {(props) => (
          <textarea
            {...props}
            className="field"
            value={values.crops}
            onChange={(event) => {
              update("crops", event.target.value);
            }}
          />
        )}
      </Field>

      <div className="grid gap-5 md:grid-cols-2">
        <Field
          id="volume"
          label="Approximate volume"
          error={errors.volume}
          hint="Optional. Cases or crates per week, if you know it."
        >
          {(props) => (
            <input
              {...props}
              className="field"
              value={values.volume}
              onChange={(event) => {
                update("volume", event.target.value);
              }}
            />
          )}
        </Field>
        <Field id="area" label="Delivery area" error={errors.area} hint="Optional. County or city.">
          {(props) => (
            <input
              {...props}
              className="field"
              value={values.area}
              onChange={(event) => {
                update("area", event.target.value);
              }}
            />
          )}
        </Field>
      </div>

      <Field id="message" label="Message" error={errors.message} hint="Optional.">
        {(props) => (
          <textarea
            {...props}
            className="field"
            value={values.message}
            onChange={(event) => {
              update("message", event.target.value);
            }}
          />
        )}
      </Field>

      <div className="absolute left-[-9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={honeypotId}>Company website</label>
        <input
          id={honeypotId}
          name="companyWebsite"
          tabIndex={-1}
          autoComplete="off"
          value={values.companyWebsite}
          onChange={(event) => {
            update("companyWebsite", event.target.value);
          }}
        />
      </div>

      <p className="measure text-sm text-muted">
        Email delivery is not connected yet. For an answer now, call{" "}
        <a href={phoneHref}>{phoneDisplay}</a> or email <a href={`mailto:${salesEmail}`}>{salesEmail}</a>.
      </p>

      <button type="submit" className="button-primary w-full sm:w-auto" disabled={pending}>
        {pending ? "Sending inquiry" : "Send inquiry"}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  required = false,
  nativeRequired = true,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  nativeRequired?: boolean;
  error?: string;
  hint?: string;
  children: (props: {
    id: string;
    name: string;
    required: boolean;
    "aria-invalid": boolean | undefined;
    "aria-describedby": string | undefined;
    "aria-required": boolean | undefined;
  }) => ReactNode;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {required ? (
          <span aria-hidden="true"> *</span>
        ) : null}
      </label>
      {hint ? (
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {children({
        id,
        name: id,
        required: required && nativeRequired,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
        "aria-required": required ? true : undefined,
      })}
      {error ? (
        <p id={errorId} className="text-sm text-clay">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function readErrors(payload: unknown): FieldErrors | null {
  if (typeof payload !== "object" || payload === null || !("errors" in payload)) {
    return null;
  }
  const errors = payload.errors;
  if (typeof errors !== "object" || errors === null) {
    return null;
  }
  const result: FieldErrors = {};
  for (const [key, value] of Object.entries(errors)) {
    if (typeof value === "string") {
      result[key as keyof FieldErrors] = value;
    }
  }
  return result;
}

function readMessage(payload: unknown): string | null {
  if (typeof payload !== "object" || payload === null || !("message" in payload)) {
    return null;
  }
  return typeof payload.message === "string" ? payload.message : null;
}
