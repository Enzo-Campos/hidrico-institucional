import nodemailer from "nodemailer";

const SUBJECTS: Record<string, string> = {
  orcamento: "Solicitação de orçamento",
  suporte: "Suporte técnico",
  revendedor: "Quero ser revendedor",
  duvida: "Dúvida sobre produto",
  outro: "Outro",
};

const port = Number(process.env.SMTP_PORT ?? 465);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port,
  secure: port === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function verifyCaptcha(token: string) {
  if (!token) return false;
  try {
    const res = await fetch("https://api.hcaptcha.com/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret: process.env.HCAPTCHA_SECRET ?? "", response: token }),
    });
    const result = await res.json();
    return result.success === true;
  } catch {
    return false;
  }
}

function field(data: Record<string, unknown>, key: string, max: number) {
  const value = data[key];
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Requisição inválida." }, { status: 400 });
  }

  if (!(await verifyCaptcha(field(data, "captchaToken", 5000)))) {
    return Response.json({ error: "Confirme que você não é um robô." }, { status: 400 });
  }

  const name = field(data, "name", 200);
  const email = field(data, "email", 200);
  const phone = field(data, "phone", 50);
  const subject = SUBJECTS[field(data, "subject", 50)] ?? "Não informado";
  const message = field(data, "message", 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Preencha nome, e-mail válido e mensagem." }, { status: 400 });
  }

  const rows = [
    ["Nome", name],
    ["E-mail", email],
    ["Telefone", phone || "Não informado"],
    ["Assunto", subject],
  ];

  try {
    await transporter.sendMail({
      from: `"Site Hídrico Química" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO,
      replyTo: { name, address: email },
      subject: `[Site] ${subject} — ${name}`,
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMensagem:\n${message}`,
      html: `
        <h2 style="font-family:sans-serif;color:#007800">Nova mensagem pelo site</h2>
        <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
          ${rows
            .map(
              ([k, v]) =>
                `<tr><td style="padding:4px 12px 4px 0;font-weight:bold">${k}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`,
            )
            .join("")}
        </table>
        <p style="font-family:sans-serif;font-size:14px;font-weight:bold;margin-top:16px">Mensagem:</p>
        <p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(message)}</p>
      `,
    });
  } catch (err) {
    console.error("Falha ao enviar e-mail de contato:", err);
    return Response.json({ error: "Não foi possível enviar a mensagem." }, { status: 500 });
  }

  return Response.json({ ok: true });
}
