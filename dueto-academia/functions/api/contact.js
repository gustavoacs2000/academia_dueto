const DEFAULT_TO_EMAIL = "academiademusicadueto@gmail.com";

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: JSON_HEADERS,
  });
}

function clean(value, maxLength = 500) {
  return String(value || "").trim().slice(0, maxLength);
}

function escapeHtml(value) {
  return clean(value, 2000)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function normalize(payload) {
  return {
    name: clean(payload?.name, 120),
    phone: clean(payload?.phone, 40),
    email: clean(payload?.email, 160).toLowerCase(),
    age: clean(payload?.age, 40),
    course: clean(payload?.course, 80),
    schedule: clean(payload?.schedule, 80),
    message: clean(payload?.message, 1200),
  };
}

function validate(data) {
  if (!data.name) return "Informe seu nome.";
  if (data.phone.replace(/\D/g, "").length < 10) return "Informe um WhatsApp valido.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return "Informe um email valido.";
  if (!data.course) return "Selecione um instrumento de interesse.";
  return "";
}

function optional(value) {
  return value || "Nao informado";
}

function buildEmail(data, request) {
  const submittedAt = new Date().toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
  });
  const source = request.headers.get("referer") || "Site Dueto Academia";

  const rows = [
    ["Nome", data.name],
    ["WhatsApp", data.phone],
    ["Email", data.email],
    ["Idade do aluno", optional(data.age)],
    ["Instrumento", data.course],
    ["Horario preferido", optional(data.schedule)],
    ["Mensagem", optional(data.message)],
    ["Origem", source],
    ["Data", submittedAt],
  ];

  const text = [
    "Novo formulario de contato recebido pelo site.",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  const htmlRows = rows
    .map(([label, value]) => {
      return `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #e7e2d9;color:#6b7280;font-size:13px;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #e7e2d9;color:#111827;font-size:13px;">${escapeHtml(value).replace(/\n/g, "<br>")}</td>
        </tr>
      `;
    })
    .join("");

  const html = `
    <div style="font-family:Arial,sans-serif;background:#faf6ef;padding:24px;color:#111827;">
      <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e7e2d9;border-radius:12px;overflow:hidden;">
        <div style="background:#1A2E4A;color:#ffffff;padding:18px 22px;">
          <h1 style="font-size:18px;margin:0;">Novo contato - Dueto Academia</h1>
          <p style="font-size:13px;margin:6px 0 0;color:#d7dde7;">Formulario enviado pelo site</p>
        </div>
        <table style="width:100%;border-collapse:collapse;">
          <tbody>${htmlRows}</tbody>
        </table>
      </div>
    </div>
  `;

  return {
    subject: `Novo contato: ${data.name} - ${data.course}`,
    text,
    html,
  };
}

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        allow: "POST, OPTIONS",
      },
    });
  }

  if (request.method !== "POST") {
    return json({ error: "Metodo nao permitido." }, 405);
  }

  const resendApiKey = clean(env.RESEND_API_KEY, 500);
  const fromEmail = clean(env.CONTACT_FROM_EMAIL, 200);

  if (!resendApiKey || !fromEmail) {
    return json({ error: "Envio de email ainda nao configurado." }, 503);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "Dados invalidos." }, 400);
  }

  const data = normalize(payload);
  const validationError = validate(data);
  if (validationError) {
    return json({ error: validationError }, 400);
  }

  const toEmail = clean(env.CONTACT_TO_EMAIL, 160) || DEFAULT_TO_EMAIL;
  const email = buildEmail(data, request);

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: data.email,
      subject: email.subject,
      text: email.text,
      html: email.html,
    }),
  });

  if (!resendResponse.ok) {
    const resendError = await resendResponse.text();
    console.error("Resend email failed", resendResponse.status, resendError);
    return json({ error: "Nao foi possivel enviar sua mensagem agora." }, 502);
  }

  return json({ ok: true });
}
