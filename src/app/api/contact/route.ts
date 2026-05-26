import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

type ContactPayload = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  topic?: string;
  message?: string;
};

function escape(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Cuerpo inválido." }, { status: 400 });
  }

  const name = (body.name ?? "").toString().trim();
  const email = (body.email ?? "").toString().trim();
  const message = (body.message ?? "").toString().trim();
  const company = (body.company ?? "").toString().trim();
  const phone = (body.phone ?? "").toString().trim();
  const topic = (body.topic ?? "").toString().trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Nombre, email y mensaje son obligatorios." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Email inválido." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO ?? "ventas@mufin.cl";
  // CONTACT_FROM debe usar un dominio verificado en Resend (ej: mail.mufin.cl).
  const from = process.env.CONTACT_FROM ?? "mufin web <web@mail.mufin.cl>";

  if (!apiKey) {
    console.warn(
      "[contact] RESEND_API_KEY not configured — logging payload instead.",
      { name, email, company, topic },
    );
    return NextResponse.json({ ok: true, delivered: false });
  }

  const resend = new Resend(apiKey);

  const html = `
    <div style="font-family:Inter,system-ui,sans-serif;line-height:1.5;color:#111">
      <h2 style="margin:0 0 16px">Nuevo contacto desde mufin.cl</h2>
      <table cellpadding="6" style="font-size:14px;border-collapse:collapse">
        <tr><td><b>Nombre</b></td><td>${escape(name)}</td></tr>
        <tr><td><b>Email</b></td><td>${escape(email)}</td></tr>
        <tr><td><b>Empresa</b></td><td>${escape(company || "—")}</td></tr>
        <tr><td><b>Teléfono</b></td><td>${escape(phone || "—")}</td></tr>
        <tr><td><b>Tema</b></td><td>${escape(topic || "—")}</td></tr>
      </table>
      <h3 style="margin:20px 0 8px">Mensaje</h3>
      <p style="white-space:pre-wrap;background:#f5f3ff;border-left:3px solid #7c3aed;padding:12px 14px;border-radius:6px">${escape(message)}</p>
    </div>
  `;

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `[mufin.cl] ${topic || "Nuevo contacto"} — ${name}`,
      html,
    });

    if (error) {
      console.error("[contact] resend error", error);
      return NextResponse.json(
        { error: "No se pudo enviar el mensaje." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("[contact] unexpected error", err);
    return NextResponse.json(
      { error: "Error inesperado al enviar." },
      { status: 500 },
    );
  }
}
