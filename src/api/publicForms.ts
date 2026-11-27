/** Proposed Laravel payloads. No public submission endpoints are connected. */
export interface ContactPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  enquiry_type: string;
  message: string;
  preview_acknowledgement: boolean;
}
export interface QuotePayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  cargo_description: string;
  origin: string;
  destination: string;
  weight_or_volume: string;
  preferred_date: string;
  additional_information: string;
  preview_acknowledgement: boolean;
}
export interface CareerApplicationPayload {
  vacancy_id: string;
  name: string;
  email: string;
  phone: string;
  cv: File;
  privacy_consent: boolean;
}
export type SubmissionState =
  | { status: "idle" | "loading" | "preview" }
  | { status: "accepted"; message: string }
  | { status: "error"; message: string; errors?: Record<string, string[]> };

export function contactPayload(form: HTMLFormElement): ContactPayload {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? "").trim();
  return {
    name: text("name"), company: text("company"), email: text("email"),
    phone: text("phone"), enquiry_type: text("enquiry_type"), message: text("message"),
    preview_acknowledgement: data.has("preview_acknowledgement"),
  };
}
export function quotePayload(form: HTMLFormElement): QuotePayload {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name) ?? "").trim();
  return {
    name: text("name"), company: text("company"), email: text("email"), phone: text("phone"),
    service: text("service"), cargo_description: text("cargo_description"), origin: text("origin"),
    destination: text("destination"), weight_or_volume: text("weight_or_volume"),
    preferred_date: text("preferred_date"), additional_information: text("additional_information"),
    preview_acknowledgement: data.has("preview_acknowledgement"),
  };
}
