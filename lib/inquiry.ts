import { buyerTypes, type BuyerType } from "./site";

export type InquiryFields = {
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

export type AcceptedInquiry = {
  name: string;
  business: string;
  email: string;
  phone: string;
  buyerType: BuyerType;
  crops: string;
  volume: string;
  area: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof InquiryFields, string>>;

export type InquiryValidation =
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; inquiry: AcceptedInquiry }
  | { ok: false; errors: FieldErrors };

const buyerTypeValues = new Set<string>(buyerTypes.map((type) => type.value));

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isBuyerType(value: string): value is BuyerType {
  return buyerTypeValues.has(value);
}

export function validateInquiry(input: unknown): InquiryValidation {
  if (typeof input !== "object" || input === null) {
    return { ok: false, errors: { name: "Send the inquiry as a form." } };
  }

  const record = input as Record<string, unknown>;
  const fields: InquiryFields = {
    name: readString(record.name),
    business: readString(record.business),
    email: readString(record.email),
    phone: readString(record.phone),
    buyerType: readString(record.buyerType),
    crops: readString(record.crops),
    volume: readString(record.volume),
    area: readString(record.area),
    message: readString(record.message),
    hpConfirm: readString(record.hpConfirm),
  };

  if (fields.hpConfirm.length > 0) {
    return { ok: true, honeypot: true };
  }

  const errors: FieldErrors = {};

  if (fields.name.length < 2 || fields.name.length > 80) {
    errors.name = "Enter the name of the person we should reply to (2–80 characters).";
  }

  if (fields.business.length < 2 || fields.business.length > 120) {
    errors.business = "Enter the business name (2–120 characters).";
  }

  if (!emailPattern.test(fields.email) || fields.email.length > 120) {
    errors.email = "Enter a valid email address.";
  }

  if (fields.phone.length > 0 && !/^[0-9+().\-\s]{7,40}$/.test(fields.phone)) {
    errors.phone = "Enter a phone number we can call, or leave the field blank.";
  }

  if (!isBuyerType(fields.buyerType)) {
    errors.buyerType = "Choose the kind of buyer you are.";
  }

  if (fields.crops.length < 2 || fields.crops.length > 400) {
    errors.crops = "Name the crops you want, in 400 characters or fewer.";
  }

  if (fields.volume.length > 160) {
    errors.volume = "Keep the volume note to 160 characters.";
  }

  if (fields.area.length > 120) {
    errors.area = "Keep the delivery area to 120 characters.";
  }

  if (fields.message.length > 2000) {
    errors.message = "Keep the message to 2000 characters.";
  }

  if (Object.keys(errors).length > 0 || !isBuyerType(fields.buyerType)) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    honeypot: false,
    inquiry: {
      name: fields.name,
      business: fields.business,
      email: fields.email,
      phone: fields.phone,
      buyerType: fields.buyerType,
      crops: fields.crops,
      volume: fields.volume,
      area: fields.area,
      message: fields.message,
    },
  };
}

export const inquiryDeliveries = ["not_configured", "ignored"] as const;

export type InquiryDelivery = (typeof inquiryDeliveries)[number];

export function inquiryResultHeading(delivery: InquiryDelivery): string {
  switch (delivery) {
    case "not_configured":
    case "ignored":
      return "Inquiry not emailed";
    default: {
      const _exhaustive: never = delivery;
      return _exhaustive;
    }
  }
}
