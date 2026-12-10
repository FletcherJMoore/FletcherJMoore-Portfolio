export const contactLimits = { name: 100, email: 254, message: 3000 };
export const contactIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

export type ContactFormState = {
  id: string;
  status: "idle" | "success" | "error";
  feedback?: string;
  values?: { name: string; email: string; message: string };
};
