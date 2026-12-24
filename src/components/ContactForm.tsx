"use client";
import { useState } from "react";
import Json from "./Json";
import { MethodBadge, StatusPill } from "./Endpoint";

type Res = { code: number; text: string; body: Record<string, string | Record<string, string>> };
const STATUS_TEXT: Record<number, string> = { 201: "Created", 400: "Bad Request", 422: "Unprocessable Entity", 429: "Too Many Requests", 502: "Bad Gateway", 0: "Network Error" };

const input = "w-full bg-surface border border-line focus:border-violet-500 outline-none px-4 py-3 text-sm text-fg placeholder:text-muted-5 transition-colors font-mono";

export default function ContactForm({ email }: { email: string }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [website, setWebsite] = useState("");
  const [pending, setPending] = useState(false);
  const [res, setRes] = useState<Res | null>(null);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setRes(null);
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, website }) });
      const body = await r.json().catch(() => ({}));
      setRes({ code: r.status, text: STATUS_TEXT[r.status] ?? r.statusText, body });
      if (r.status === 201) setForm({ name: "", email: "", message: "" });
    } catch {
      setRes({ code: 0, text: STATUS_TEXT[0], body: { error: "network_error" } });
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <label className="sr-only" htmlFor="name">Nome</label>
        <input id="name" className={input} placeholder="name" value={form.name} onChange={set("name")} required autoComplete="name" />
        <label className="sr-only" htmlFor="email">E-mail</label>
        <input id="email" type="email" className={input} placeholder="email" value={form.email} onChange={set("email")} required autoComplete="email" />
        <label className="sr-only" htmlFor="message">Mensagem</label>
        <textarea id="message" className={`${input} min-h-[160px]`} placeholder="message" value={form.message} onChange={set("message")} required />
        <input tabIndex={-1} autoComplete="off" aria-hidden className="hidden" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} />
        <button disabled={pending} className="inline-flex items-center justify-center gap-3 bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white text-sm font-medium py-3.5 px-6 transition-colors">
          <MethodBadge method="POST" className="!bg-[#1c1305] !text-[#fcd34d]" /> {pending ? "enviando…" : "Enviar request"}
        </button>
        <p className="font-mono text-[11px] text-muted-5">
          ou direto: <a className="text-accent hover:text-accent-2" href={`mailto:${email}`}>{email}</a>
        </p>
      </form>

      <div className="flex flex-col gap-4">
        <div className="border border-line bg-surface">
          <div className="border-b border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest text-muted-4">request body</div>
          <Json data={{ name: form.name, email: form.email, message: form.message }} className="p-5" />
        </div>
        <div className="border border-line bg-surface" aria-live="polite">
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[10px] uppercase tracking-widest text-muted-4">
            <span>response</span>
            {res ? <StatusPill code={res.code} text={res.text} /> : <span>aguardando…</span>}
          </div>
          <Json data={res ? (res.body as never) : { status: "idle" }} className="p-5" />
        </div>
      </div>
    </div>
  );
}
