import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import heroImg from "@/assets/hero-landscape.jpg";
import husarstugaImg from "@/assets/husarstuga.webp";
import skogstugaImg from "@/assets/skogstuga.webp";
import { CabinCard } from "@/components/CabinCard";
import { ContactSection } from "@/components/ContactSection";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/i18n/LanguageContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Schwedenurlaub im roten Ferienhaus – Ädelfors" },
      {
        name: "description",
        content:
          "Ferienhäuser direkt an Fluss, Wasserfall, Seen und Wäldern in Småland, Schweden. Husarstuga & Skogstuga bei Ädelfors.",
      },
      { property: "og:title", content: "Schwedenurlaub im roten Ferienhaus – Ädelfors" },
      {
        property: "og:description",
        content: "Ferienhäuser direkt an Fluss, Wasserfall, Seen und Wäldern in Småland, Schweden.",
      },
    ],
  }),
  component: Index,
});

const amenityKeys = [
  "amenity.heating",
  "amenity.kitchen",
  "amenity.wifi",
  "amenity.parking",
  "amenity.fireplace",
  "amenity.terrace",
  "amenity.noSmoking",
  "amenity.wardrobe",
  "amenity.coffee",
  "amenity.kettle",
];

function Index() {
  const { t } = useLanguage();

  useEffect(() => {
    if (document.getElementById("poper-js-script")) return;
    const script = document.createElement("script");
    script.id = "poper-js-script";
    script.src = "https://app.poper.ai/share/poper.js?accountID=8b8c7946a5d0a3b06a96b2b1939ce710&v=mpcj4eyh";
    script.defer = true;
    script.dataset.accountId = "8b8c7946a5d0a3b06a96b2b1939ce710";
    script.dataset.domain = "adelfors.com";
    document.body.appendChild(script);

    const configScript = document.createElement("script");
    configScript.textContent = `
      window.Poper = window.Poper || [];
      window.Poper.push({
        accountID: "8b8c7946a5d0a3b06a96b2b1939ce710",
        domain: "adelfors.com",
      });
    `;
    document.body.appendChild(configScript);

    return () => {
      document.body.removeChild(script);
      document.body.removeChild(configScript);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <LanguageSwitcher />

      {/* Hero */}
      <section className="relative h-screen min-h-[360px] flex items-center justify-center overflow-hidden">
        <img
          src={heroImg}
          alt={t("hero.imgAlt")}
          className="absolute inset-0 w-full h-full object-cover"
          width={192}
          height={640}
        />
        <div className="absolute inset-0 bg-foreground/40" />
        <div className="relative text-center px-4 max-w-4xl">
          <p className="text-primary-foreground/80 text-sm font-semibold uppercase tracking-widest mb-2 mt-32">
            <a href="https://www.adelfors.com" target="_blank" rel="noopener noreferrer" className="hover:underline">
              {t("hero.subtitle")}
            </a>
          </p>
          <h1 className="font-bold font-heading text-primary-foreground leading-tight md:text-4xl text-2xl">
            {t("hero.title")}
          </h1>
          <a
            href="#kontakt"
            className="inline-block mt-16 bg-cta text-cta-foreground rounded font-semibold hover:opacity-90 transition-opacity text-2xl my-0 mx-[2px] px-0 py-px"
          >
            {t("hero.cta")}
          </a>
        </div>
        <div className="poper-11186 absolute bottom-4 left-1/2 -translate-x-1/2 w-full max-w-5xl px-4 z-10" />
      </section>

      {/* Intro */}
      <section className="max-w-5xl text-center mx-0 px-[16px] py-[10px] mb-24 md:mb-32 border-b border-border pb-16">
        <p className="text-muted-foreground leading-relaxed max-w-4xl mx-auto">{t("intro.text")}</p>
      </section>

      {/* Cabins */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-2 gap-8">
          <CabinCard
            name="Husarstuga"
            image={husarstugaImg}
            location="Adelfors, Småland"
            guests={4}
            bedrooms={2}
            beds={4}
            descriptionKey="cabin.husarstuga.desc"
            amenityKeys={amenityKeys}
          />
          <CabinCard
            name="Skogstuga"
            image={skogstugaImg}
            location="Adelfors, Småland"
            guests={4}
            bedrooms={2}
            beds={4}
            descriptionKey="cabin.skogstuga.desc"
            amenityKeys={amenityKeys}
          />
        </div>
      </section>

      {/* Contact */}
      <ContactSection />

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {t("footer.company")}
        </p>
        <p className="mt-1">
          <a href="mailto:booking@adelfors.com" className="text-primary hover:underline">
            booking@adelfors.com
          </a>
          {" · "}
          <a href="tel:+46722349959" className="text-primary hover:underline">
            +46722349959
          </a>
        </p>
      </footer>
    </div>
  );
}
