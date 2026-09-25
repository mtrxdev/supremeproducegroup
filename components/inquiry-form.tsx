"use client";

import { useId, useRef, useState } from "react";
import {
  inquiryResultHeading,
  validateInquiry,
  type FieldErrors,
  type InquiryDelivery,
} from "@/lib/inquiry";
import {
  buyerTypes,
  inquiryNotConfiguredMessage,
  phoneDisplay,
  phoneHref,
  salesEmail,
} from "@/lib/site";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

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
  hpConfirm: string;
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
  hpConfirm: "",
};

type DoneState = {
  heading: string;
  message: string;
};

export function InquiryForm() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState<DoneState | null>(null);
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
      const heading = inquiryResultHeading(readDelivery(payload) ?? "not_configured");
      setDone({ heading, message });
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

  if (done) {
    return (
      <div>
        <h2 ref={confirmationRef} tabIndex={-1} className="text-[1.75rem] outline-none">
          {done.heading}
        </h2>
        <p className="measure mt-4">{done.message}</p>
        <p className="mt-4 flex flex-col gap-1">
          <a className="inline-flex min-h-11 items-center" href={`mailto:${salesEmail}`}>
            {salesEmail}
          </a>
          <a className="inline-flex min-h-11 items-center" href={phoneHref}>
            {phoneDisplay}
          </a>
        </p>
      </div>
    );
  }

  const errorEntries = Object.entries(errors).filter((entry): entry is [string, string] => {
    return typeof entry[1] === "string" && entry[1].length > 0;
  });

  return (
    <form className="flex flex-col gap-5" onSubmit={onSubmit} noValidate aria-busy={pending}>
      <p className="text-sm text-muted-foreground">Required fields are marked.</p>
      <div role="status" aria-live="polite" className="sr-only">
        {statusMessage}
      </div>
      {errorEntries.length > 0 ? (
        <Alert variant="destructive">
          <AlertTitle>Fix the highlighted fields.</AlertTitle>
          <AlertDescription>
            <ul className="mt-2 list-disc pl-5">
              {errorEntries.map(([field, message]) => (
                <li key={field}>
                  <a href={`#${field}`}>{message}</a>
                </li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      ) : null}

      <FieldGroup>
        <div className="grid gap-5 md:grid-cols-2">
          <TextField
            id="name"
            label="Name"
            required
            error={errors.name}
            autoComplete="name"
            value={values.name}
            onChange={(value) => {
              update("name", value);
            }}
          />
          <TextField
            id="business"
            label="Business"
            required
            error={errors.business}
            autoComplete="organization"
            value={values.business}
            onChange={(value) => {
              update("business", value);
            }}
          />
          <TextField
            id="email"
            label="Email"
            required
            type="email"
            error={errors.email}
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(value) => {
              update("email", value);
            }}
          />
          <TextField
            id="phone"
            label="Phone"
            type="tel"
            error={errors.phone}
            hint="Optional."
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(value) => {
              update("phone", value);
            }}
          />
        </div>

        <Field data-invalid={errors.buyerType ? true : undefined}>
          <FieldLabel id="buyerType-label">
            Buyer type
            <span aria-hidden="true"> *</span>
          </FieldLabel>
          <ToggleGroup
            id="buyerType"
            aria-labelledby="buyerType-label"
            aria-required
            aria-invalid={errors.buyerType ? true : undefined}
            aria-describedby={errors.buyerType ? "buyerType-error" : undefined}
            spacing={2}
            value={values.buyerType ? [values.buyerType] : []}
            onValueChange={(next) => {
              update("buyerType", next[0] ?? "");
            }}
            className="flex w-full flex-wrap"
          >
            {buyerTypes.map((type) => (
              <ToggleGroupItem key={type.value} value={type.value}>
                {type.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          {errors.buyerType ? <FieldError id="buyerType-error">{errors.buyerType}</FieldError> : null}
        </Field>

        <TextField
          id="crops"
          label="Crops"
          required
          multiline
          error={errors.crops}
          hint="Name what you cook with, or ask what is packing. This form does not quote a price."
          value={values.crops}
          onChange={(value) => {
            update("crops", value);
          }}
        />

        <div className="grid gap-5 md:grid-cols-2">
          <TextField
            id="volume"
            label="Approximate volume"
            error={errors.volume}
            hint="Optional. Cases or crates a week, if you know it."
            value={values.volume}
            onChange={(value) => {
              update("volume", value);
            }}
          />
          <TextField
            id="area"
            label="Delivery area"
            error={errors.area}
            hint="Optional. County or city, and the delivery window you need."
            value={values.area}
            onChange={(value) => {
              update("area", value);
            }}
          />
        </div>

        <TextField
          id="message"
          label="Message"
          multiline
          error={errors.message}
          hint="Optional. Menu notes, a standing order, or anything we should know before we quote."
          value={values.message}
          onChange={(value) => {
            update("message", value);
          }}
        />
      </FieldGroup>

      <div className="absolute left-[-9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={honeypotId}>Company website</label>
        <input
          id={honeypotId}
          name="hpConfirm"
          tabIndex={-1}
          autoComplete="off"
          value={values.hpConfirm}
          onChange={(event) => {
            update("hpConfirm", event.target.value);
          }}
        />
      </div>

      <p className="measure text-sm text-muted-foreground">
        Email delivery is not connected yet. For an answer now, call{" "}
        <a href={phoneHref}>{phoneDisplay}</a> or email <a href={`mailto:${salesEmail}`}>{salesEmail}</a>.
      </p>

      <Button type="submit" className="w-full sm:w-auto" disabled={pending}>
        {pending ? "Sending inquiry" : "Send inquiry"}
      </Button>
    </form>
  );
}

function TextField({
  id,
  label,
  required = false,
  type = "text",
  multiline = false,
  error,
  hint,
  value,
  onChange,
  autoComplete,
  inputMode,
}: {
  id: string;
  label: string;
  required?: boolean;
  type?: "text" | "email" | "tel";
  multiline?: boolean;
  error?: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  inputMode?: "email" | "tel";
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const shared = {
    id,
    name: id,
    required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    "aria-required": required ? true : undefined,
    value,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      onChange(event.target.value);
    },
  };

  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </FieldLabel>
      {hint ? <FieldDescription id={hintId}>{hint}</FieldDescription> : null}
      {multiline ? <Textarea {...shared} /> : <Input {...shared} type={type} autoComplete={autoComplete} inputMode={inputMode} />}
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
    </Field>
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

function readDelivery(payload: unknown): InquiryDelivery | null {
  if (typeof payload !== "object" || payload === null || !("delivery" in payload)) {
    return null;
  }
  const delivery = payload.delivery;
  if (delivery === "not_configured" || delivery === "ignored") {
    return delivery;
  }
  return null;
}
