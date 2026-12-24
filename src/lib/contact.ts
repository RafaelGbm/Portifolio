export type ContactPayload = { name: string; email: string; message: string };

export function validate(input: unknown): { ok: true; data: ContactPayload } | { ok: false; errors: Record<string, string> } {
  const b = (input ?? {}) as Record<string, unknown>;
  const name = typeof b.name === "string" ? b.name.trim() : "";
  const email = typeof b.email === "string" ? b.email.trim() : "";
  const message = typeof b.message === "string" ? b.message.trim() : "";
  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) errors.name = "entre 2 e 100 caracteres";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) errors.email = "e-mail inválido";
  if (message.length < 10 || message.length > 3000) errors.message = "entre 10 e 3000 caracteres";
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data: { name, email, message } };
}
