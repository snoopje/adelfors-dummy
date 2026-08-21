import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export function ContactSection() {
  const { t } = useLanguage();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${t("contact.inquiryFrom")} ${firstName} ${lastName}`);
    const body = encodeURIComponent(
      `${t("contact.firstName")}: ${firstName}\n${t("contact.lastName")}: ${lastName}\n${t("contact.email")}: ${email}\n\n${t("contact.message")}:\n${message}`
    );
    window.location.href = `mailto:booking@adelfors.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="kontakt" className="max-w-3xl mx-auto px-4 py-20">
      <h2 className="text-4xl font-bold text-center font-heading mb-2">{t("contact.title")}</h2>
      <p className="text-center text-muted-foreground mb-10">
        {t("contact.subtitle")}
      </p>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <p className="text-sm text-muted-foreground">
          {t("contact.reachUs")}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1">{t("contact.firstName")}</label>
            <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full border border-input rounded px-3 py-2 bg-card text-foreground" required />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">{t("contact.lastName")}</label>
            <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full border border-input rounded px-3 py-2 bg-card text-foreground" required />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">{t("contact.email")}</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-input rounded px-3 py-2 bg-card text-foreground" required />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">{t("contact.message")}</label>
          <textarea rows={6} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full border border-input rounded px-3 py-2 bg-card text-foreground resize-y" required />
        </div>
        <button type="submit" className="bg-cta text-cta-foreground px-6 py-2.5 rounded font-semibold hover:opacity-90 transition-opacity">
          {t("contact.send")}
        </button>
      </form>

      <div className="flex items-center gap-4 my-10">
        <div className="flex-1 h-px bg-border" />
        <span className="text-muted-foreground text-sm">{t("contact.or")}</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      <div className="border border-border rounded-lg p-6 bg-card">
        <h3 className="font-heading font-bold text-lg uppercase tracking-wide mb-3">{t("contact.title")}</h3>
        <p className="text-sm">Anita Hazekamp Tress, Ädelfors Consult AB</p>
        <p className="text-sm mb-4">Malmvägen 1, 574 54 Holsbybrunn</p>
        <a href="tel:+46722349959" className="inline-flex items-center gap-2 bg-cta text-cta-foreground px-5 py-2 rounded font-semibold text-sm hover:opacity-90 transition-opacity mb-2">
          📞 +46722349959
        </a>
        <br />
        <a href="mailto:booking@adelfors.com" className="text-primary font-semibold text-sm hover:underline">
          booking@adelfors.com
        </a>
      </div>
    </section>
  );
}
