import { useState } from "react";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function ContactForm() {
  const { t } = useLanguage();
  const f = t.contactForm;

  const [formData, setFormData] = useState({
    nombre: "",
    empresa: "",
    correo: "",
    telefono: "",
    industria: f.defaultIndustria,
    volumen: f.defaultVolumen,
    servicio: f.defaultServicio,
    mensaje: "",
    consentimiento: false,
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consentimiento) {
      setStatus("error");
      setErrorMessage(f.consentError);
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/lead-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error("Submission failed");
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("No se pudo enviar tu solicitud / Unable to send your request. Inténtalo nuevamente / Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="p-8 rounded-2xl bg-[#101B2A] border border-[#00C8FF]/40 text-center space-y-4 shadow-[0_0_30px_rgba(0,200,255,0.15)]">
        <div className="w-16 h-16 bg-[#00C8FF]/20 rounded-full flex items-center justify-center mx-auto text-[#00C8FF]">
          <CheckCircle className="w-9 h-9" />
        </div>
        <h3 className="text-2xl font-display uppercase tracking-wide text-white">
          {f.successTitle}
        </h3>
        <p className="text-sm text-[#A5B4C3] max-w-md mx-auto leading-relaxed">
          {f.successText.replace("<0>", "").replace("</0>", "")}
        </p>
        <button
          onClick={() => {
            setStatus("idle");
            setFormData({
              nombre: "",
              empresa: "",
              correo: "",
              telefono: "",
              industria: f.defaultIndustria,
              volumen: f.defaultVolumen,
              servicio: f.defaultServicio,
              mensaje: "",
              consentimiento: false,
            });
          }}
          className="mt-4 px-6 py-2.5 rounded-lg text-xs font-semibold bg-[#101B2A] border border-[#00C8FF]/40 text-[#00C8FF] hover:bg-[#00C8FF]/10 transition-colors"
        >
          {f.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-8 rounded-2xl bg-[#101B2A]/90 border border-[#00C8FF]/30 space-y-5 shadow-[0_4px_40px_rgba(0,0,0,0.4)] backdrop-blur-md"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#C7D2DD] mb-1.5">
            {f.fields.nombre}
          </label>
          <input
            type="text"
            required
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            placeholder={f.fields.nombrePlaceholder}
            className="w-full px-4 py-2.5 rounded-lg bg-[#05070B] border border-white/10 text-white placeholder-[#A5B4C3]/50 focus:outline-hidden focus:border-[#00C8FF] text-sm transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#C7D2DD] mb-1.5">
            {f.fields.empresa}
          </label>
          <input
            type="text"
            required
            value={formData.empresa}
            onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
            placeholder={f.fields.empresaPlaceholder}
            className="w-full px-4 py-2.5 rounded-lg bg-[#05070B] border border-white/10 text-white placeholder-[#A5B4C3]/50 focus:outline-hidden focus:border-[#00C8FF] text-sm transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#C7D2DD] mb-1.5">
            {f.fields.correo}
          </label>
          <input
            type="email"
            required
            value={formData.correo}
            onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
            placeholder={f.fields.correoPlaceholder}
            className="w-full px-4 py-2.5 rounded-lg bg-[#05070B] border border-white/10 text-white placeholder-[#A5B4C3]/50 focus:outline-hidden focus:border-[#00C8FF] text-sm transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#C7D2DD] mb-1.5">
            {f.fields.telefono}
          </label>
          <input
            type="tel"
            required
            value={formData.telefono}
            onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
            placeholder={f.fields.telefonoPlaceholder}
            className="w-full px-4 py-2.5 rounded-lg bg-[#05070B] border border-white/10 text-white placeholder-[#A5B4C3]/50 focus:outline-hidden focus:border-[#00C8FF] text-sm transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#C7D2DD] mb-1.5">
            {f.fields.industria}
          </label>
          <select
            value={formData.industria}
            onChange={(e) => setFormData({ ...formData, industria: e.target.value })}
            className="w-full px-3 py-2.5 rounded-lg bg-[#05070B] border border-white/10 text-white text-sm focus:outline-hidden focus:border-[#00C8FF] transition-colors"
          >
            {f.industriasOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#C7D2DD] mb-1.5">
            {f.fields.volumen}
          </label>
          <select
            value={formData.volumen}
            onChange={(e) => setFormData({ ...formData, volumen: e.target.value })}
            className="w-full px-3 py-2.5 rounded-lg bg-[#05070B] border border-white/10 text-white text-sm focus:outline-hidden focus:border-[#00C8FF] transition-colors"
          >
            {f.volumenOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#C7D2DD] mb-1.5">
            {f.fields.servicio}
          </label>
          <select
            value={formData.servicio}
            onChange={(e) => setFormData({ ...formData, servicio: e.target.value })}
            className="w-full px-3 py-2.5 rounded-lg bg-[#05070B] border border-white/10 text-white text-sm focus:outline-hidden focus:border-[#00C8FF] transition-colors"
          >
            {f.servicioOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#C7D2DD] mb-1.5">
          {f.fields.mensaje}
        </label>
        <textarea
          rows={3}
          value={formData.mensaje}
          onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
          placeholder={f.fields.mensajePlaceholder}
          className="w-full px-4 py-2.5 rounded-lg bg-[#05070B] border border-white/10 text-white placeholder-[#A5B4C3]/50 focus:outline-hidden focus:border-[#00C8FF] text-sm transition-colors resize-none"
        />
      </div>

      <div className="flex items-start gap-3 pt-1">
        <input
          type="checkbox"
          id="consentimiento"
          required
          checked={formData.consentimiento}
          onChange={(e) => setFormData({ ...formData, consentimiento: e.target.checked })}
          className="mt-1 h-4 w-4 rounded border-white/20 bg-[#05070B] text-[#00C8FF] focus:ring-[#00C8FF]"
        />
        <label
          htmlFor="consentimiento"
          className="text-xs text-[#A5B4C3] leading-relaxed cursor-pointer"
        >
          {f.consent}
        </label>
      </div>

      {status === "error" && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-[#551010]/50 border border-red-500/40 text-red-200 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full py-3.5 px-6 rounded-lg bg-[#00C8FF] hover:bg-[#7ae6ff] text-[#05070B] font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_0_24px_rgba(0,200,255,0.4)] hover:shadow-[0_0_36px_rgba(0,200,255,0.7)] flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{f.loading}</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>{f.submit}</span>
          </>
        )}
      </button>

      <p className="text-center text-[11px] text-[#A5B4C3]/70">{f.footer}</p>
    </form>
  );
}
