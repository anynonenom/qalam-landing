export type Lang = "fr" | "ar" | "en";
export type Dir = "ltr" | "rtl";

export interface DemoFormData {
  name: string;
  phone: string;
  email: string;
  school: string;
  city: string;
  role: string;
  /** honeypot — should always be empty */
  trap?: string;
}
