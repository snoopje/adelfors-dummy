import { useLanguage } from "@/i18n/LanguageContext";

interface CabinCardProps {
  name: string;
  image: string;
  location: string;
  guests: number;
  bedrooms: number;
  beds: number;
  descriptionKey: string;
  amenityKeys: string[];
}

export function CabinCard({ name, image, location, guests, bedrooms, beds, descriptionKey, amenityKeys }: CabinCardProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-card rounded-lg shadow-md overflow-hidden">
      <div className="bg-cabin-header text-cabin-header-foreground text-center py-2 uppercase tracking-widest font-heading text-lg font-bold">
        {name}
      </div>
      <img src={image} alt={`${name} Ferienhaus in Ädelfors, Småland`} className="w-full h-64 object-cover" loading="lazy" width={800} height={544} />
      <div className="p-6">
        <p className="text-sm text-muted-foreground mb-3">
          📍 {location} · {guests} {t("cabin.guests")} · {bedrooms} {t("cabin.bedrooms")} · {beds} {t("cabin.beds")}
        </p>
        <p className="text-foreground text-sm leading-relaxed mb-4">{t(descriptionKey)}</p>

        <div className="flex flex-wrap gap-4 mb-6">
          {amenityKeys.map((key) => (
            <span key={key} className="text-xs text-muted-foreground text-center">{t(key)}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
