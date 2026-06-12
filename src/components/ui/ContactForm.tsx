import { useState } from "react";

interface Translations {
  name: string;
  email: string;
  service: string;
  message: string;
  submit: string;
  success: string;
  error: string;
  nameRequired: string;
  emailRequired: string;
  serviceRequired: string;
  messageRequired: string;
  selectService: string;
}

interface ServiceOption {
  value: string;
  label: string;
}

interface ContactFormProps {
  lang: "en" | "ar";
  translations: Translations;
  services: ServiceOption[];
  accessKey: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

export default function ContactForm({ lang, translations: t, services, accessKey }: ContactFormProps) {
  const [fields, setFields] = useState({ name: "", email: "", service: "", message: "", honeypot: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState(t.error);

  function validate(): boolean {
    const e: FormErrors = {};
    if (!fields.name.trim()) e.name = t.nameRequired;
    if (!fields.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = t.emailRequired;
    if (!fields.service) e.service = t.serviceRequired;
    if (!fields.message.trim()) e.message = t.messageRequired;
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (fields.honeypot) return;
    if (!validate()) return;

    setStatus("submitting");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name: fields.name,
          email: fields.email,
          service: fields.service,
          message: fields.message,
          // Auto-reply fields
          from_name: "Deciphi",
          subject: `New inquiry from ${fields.name} — ${fields.service}`,
          replyto: fields.email,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
      } else {
        setErrorMessage(data.message ?? t.error);
        setStatus("error");
      }
    } catch {
      setErrorMessage(t.error);
      setStatus("error");
    }
  }

  function setField<K extends keyof typeof fields>(key: K, value: string) {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (key in errors) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  const dir = lang === "ar" ? "rtl" : "ltr";
  const inputBase = "w-full rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 transition-colors";
  const inputError = "border-red-400 bg-red-50";
  const inputNormal = "border-gray-200 bg-white";

  if (status === "success") {
    return (
      <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-8 text-center">
        <svg className="w-12 h-12 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="font-semibold text-lg">{t.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} dir={dir} noValidate className="space-y-5">
      {/* Honeypot */}
      <input
        type="text"
        name="_gotcha"
        value={fields.honeypot}
        onChange={(e) => setFields((p) => ({ ...p, honeypot: e.target.value }))}
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
      />

      {/* Name */}
      <div>
        <label htmlFor="cf-name" className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.name}
        </label>
        <input
          id="cf-name"
          type="text"
          value={fields.name}
          onChange={(e) => setField("name", e.target.value)}
          className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
          autoComplete="name"
        />
        {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="cf-email" className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.email}
        </label>
        <input
          id="cf-email"
          type="email"
          value={fields.email}
          onChange={(e) => setField("email", e.target.value)}
          className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
          autoComplete="email"
          dir="ltr"
        />
        {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
      </div>

      {/* Service */}
      <div>
        <label htmlFor="cf-service" className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.service}
        </label>
        <select
          id="cf-service"
          value={fields.service}
          onChange={(e) => setField("service", e.target.value)}
          className={`${inputBase} ${errors.service ? inputError : inputNormal} cursor-pointer`}
        >
          <option value="">{t.selectService}</option>
          {services.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
        {errors.service && <p className="mt-1.5 text-xs text-red-600">{errors.service}</p>}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="cf-message" className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.message}
        </label>
        <textarea
          id="cf-message"
          rows={5}
          value={fields.message}
          onChange={(e) => setField("message", e.target.value)}
          className={`${inputBase} ${errors.message ? inputError : inputNormal} resize-none`}
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>}
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-brand-600 text-white font-semibold px-6 py-3.5 rounded-lg hover:bg-brand-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {status === "submitting" && (
          <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
          </svg>
        )}
        {status === "submitting" ? "..." : t.submit}
      </button>
    </form>
  );
}
