import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const schema = z.object({
  nombre: z.string().trim().min(1).max(150),
  empresa: z.string().trim().min(1).max(200),
  correo: z.string().trim().email().max(254),
  telefono: z.string().trim().max(60),
  industria: z.string().max(200),
  volumen: z.string().max(200),
  servicio: z.string().max(200),
  mensaje: z.string().max(5000),
  consentimiento: z.literal(true),
});
export const Route = createFileRoute("/api/lead-capture")({
  server: { handlers: { POST: async ({ request }) => {
    const reply = (status: number, success: boolean) => Response.json({ success }, { status });
    try {
      const origin = request.headers.get("origin");
      if (origin && origin !== new URL(request.url).origin) return reply(403, false);
      const raw = await request.text();
      if (raw.length > 16000) return reply(413, false);
      const lead = schema.safeParse(JSON.parse(raw));
      if (!lead.success) return reply(400, false);
      const url = process.env.SUPABASE_URL;
      const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
      if (!url || !key) return reply(503, false);
      const stored = await fetch(`${url.replace(/\/$/, "")}/rest/v1/leads`, {
        method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify(lead.data), signal: AbortSignal.timeout(10000),
      });
      if (!stored.ok) return reply(502, false);
      const { RESEND_API_KEY, LEAD_EMAIL_FROM, LEAD_EMAIL_TO } = process.env;
      if (RESEND_API_KEY && LEAD_EMAIL_FROM && LEAD_EMAIL_TO) {
        try {
          const sent = await fetch("https://api.resend.com/emails", {
            method: "POST", headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
            body: JSON.stringify({ from: LEAD_EMAIL_FROM, to: [LEAD_EMAIL_TO], subject: "Nuevo prospecto Atractor Agency", text: Object.entries(lead.data).map(([k,v]) => `${k}: ${v}`).join("\n"), reply_to: lead.data.correo }), signal: AbortSignal.timeout(8000),
          });
          if (!sent.ok) console.error("Lead notification failed", sent.status);
        } catch { console.error("Lead notification failed"); }
      }
      return reply(201, true);
    } catch { return reply(400, false); }
  } } },
});
