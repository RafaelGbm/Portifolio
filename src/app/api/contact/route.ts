import { NextResponse } from "next/server";
import { validate } from "@/lib/contact";

const hits = new Map<string, number[]>();
const WINDOW = 10 * 60_000;
const MAX = 3;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX;
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request", message: "corpo precisa ser JSON" }, { status: 400 });
  }

  // honeypot: bots preenchem, humanos não veem
  if ((body as { website?: string })?.website) return NextResponse.json({ status: "queued" }, { status: 201 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) {
    return NextResponse.json({ error: "too_many_requests", message: "calma! tente de novo em alguns minutos" }, { status: 429, headers: { "Retry-After": "600" } });
  }

  const v = validate(body);
  if (!v.ok) return NextResponse.json({ error: "unprocessable_entity", fields: v.errors }, { status: 422 });

  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: process.env.EMAILJS_SERVICE_ID,
      template_id: process.env.EMAILJS_TEMPLATE_ID,
      user_id: process.env.EMAILJS_PUBLIC_KEY,
      accessToken: process.env.EMAILJS_PRIVATE_KEY,
      template_params: { name: v.data.name, email: v.data.email, message: v.data.message, time: new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }) },
    }),
  }).catch(() => null);

  if (!res || !res.ok) {
    return NextResponse.json({ error: "bad_gateway", message: "não consegui entregar o e-mail; escreva direto para o endereço abaixo" }, { status: 502 });
  }
  return NextResponse.json({ status: "created", message: "mensagem entregue, respondo em breve" }, { status: 201 });
}
