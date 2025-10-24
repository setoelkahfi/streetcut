import { useState } from "react";
import CutCard from "../components/CutCard";
import BarbershopDetail from "../components/BarbershopDetail";
import { useLang } from "../LanguageContext";
import haptics from "../utils/haptics";
import { openUrl } from "@tauri-apps/plugin-opener";

interface Barbershop {
  id: number;
  name: { [key: string]: string };
  address: { [key: string]: string };
  rating: number;
  reviewCount: number;
  priceLevel: number;
  distance: { [key: string]: string };
  openNow: boolean;
  phone: string;
  types: string[];
  imageUrl?: string;
}

// Barbershop locations in Hagersten, Stockholm area
const BARBERSHOPS: Barbershop[] = [
  {
    id: 1,
    name: {
      fa: "هگرستن استریت کات",
      en: "Hagersten Street Cut",
      sv: "Hagersten Street Cut",
    },
    address: {
      fa: "هگرستنس گاتا 15، استکهلم",
      en: "Hågerstensvägen 15, Stockholm",
      sv: "Hågerstensvägen 15, Stockholm",
    },
    rating: 4.8,
    reviewCount: 124,
    priceLevel: 2,
    distance: {
      fa: "500 متر",
      en: "500m",
      sv: "500m",
    },
    openNow: true,
    phone: "+46 8 123 4567",
    types: ["Barbershop", "Hair Salon"],
  },
  {
    id: 2,
    name: {
      fa: "آرایشگاه مردانه نورد",
      en: "Barber Nord",
      sv: "Barber Nord",
    },
    address: {
      fa: "هگرستن تورگ 8، استکهلم",
      en: "Hägerstens Torg 8, Stockholm",
      sv: "Hägerstens Torg 8, Stockholm",
    },
    rating: 4.6,
    reviewCount: 89,
    priceLevel: 2,
    distance: {
      fa: "750 متر",
      en: "750m",
      sv: "750m",
    },
    openNow: true,
    phone: "+46 8 234 5678",
    types: ["Barbershop", "Beard Trimming"],
  },
  {
    id: 3,
    name: {
      fa: "کلاسیک کات استوکهلم",
      en: "Classic Cut Stockholm",
      sv: "Classic Cut Stockholm",
    },
    address: {
      fa: "لیلجهولمنس وگن 22، استکهلم",
      en: "Liljeholmsvägen 22, Stockholm",
      sv: "Liljeholmsvägen 22, Stockholm",
    },
    rating: 4.7,
    reviewCount: 156,
    priceLevel: 3,
    distance: {
      fa: "1.2 کیلومتر",
      en: "1.2km",
      sv: "1.2km",
    },
    openNow: true,
    phone: "+46 8 345 6789",
    types: ["Barbershop", "Hair Salon", "Grooming"],
  },
  {
    id: 4,
    name: {
      fa: "آرایشگاه سوئدی",
      en: "Swedish Barber House",
      sv: "Svenska Barber House",
    },
    address: {
      fa: "هگرستنس آله 45، استکهلم",
      en: "Hägerstensåsens Allé 45, Stockholm",
      sv: "Hägerstensåsens Allé 45, Stockholm",
    },
    rating: 4.5,
    reviewCount: 72,
    priceLevel: 2,
    distance: {
      fa: "900 متر",
      en: "900m",
      sv: "900m",
    },
    openNow: false,
    phone: "+46 8 456 7890",
    types: ["Barbershop", "Traditional Shave"],
  },
  {
    id: 5,
    name: {
      fa: "استایل مستر",
      en: "Style Master",
      sv: "Style Master",
    },
    address: {
      fa: "گران بری وگن 33، استکهلم",
      en: "Granbergsvägen 33, Stockholm",
      sv: "Granbergsvägen 33, Stockholm",
    },
    rating: 4.9,
    reviewCount: 203,
    priceLevel: 3,
    distance: {
      fa: "1.5 کیلومتر",
      en: "1.5km",
      sv: "1.5km",
    },
    openNow: true,
    phone: "+46 8 567 8901",
    types: ["Barbershop", "Hair Salon", "Styling"],
  },
  {
    id: 6,
    name: {
      fa: "آرایشگاه مدرن هگرستن",
      en: "Modern Barber Hagersten",
      sv: "Modern Barber Hagersten",
    },
    address: {
      fa: "هگرستنس گاتا 67، استکهلم",
      en: "Hågerstensvägen 67, Stockholm",
      sv: "Hågerstensvägen 67, Stockholm",
    },
    rating: 4.4,
    reviewCount: 58,
    priceLevel: 2,
    distance: {
      fa: "650 متر",
      en: "650m",
      sv: "650m",
    },
    openNow: true,
    phone: "+46 8 678 9012",
    types: ["Barbershop", "Modern Cuts"],
  },
  {
    id: 7,
    name: {
      fa: "آرایشگاه کلاسیک",
      en: "The Classic Barber",
      sv: "Den Klassiska Frisören",
    },
    address: {
      fa: "تیلوریس گاتا 12، استکهلم",
      en: "Telefonvägen 12, Stockholm",
      sv: "Telefonvägen 12, Stockholm",
    },
    rating: 4.8,
    reviewCount: 145,
    priceLevel: 2,
    distance: {
      fa: "1.8 کیلومتر",
      en: "1.8km",
      sv: "1.8km",
    },
    openNow: true,
    phone: "+46 8 789 0123",
    types: ["Barbershop", "Traditional Service"],
  },
  {
    id: 8,
    name: {
      fa: "آرایشگاه سریع",
      en: "Quick Cuts Barber",
      sv: "Snabbklipp Frisör",
    },
    address: {
      fa: "هگرستن تورگ 2، استکهلم",
      en: "Hägerstens Torg 2, Stockholm",
      sv: "Hägerstens Torg 2, Stockholm",
    },
    rating: 4.3,
    reviewCount: 91,
    priceLevel: 1,
    distance: {
      fa: "800 متر",
      en: "800m",
      sv: "800m",
    },
    openNow: false,
    phone: "+46 8 890 1234",
    types: ["Barbershop", "Walk-in"],
  },
];

export default function Cut() {
  const [selectedShop, setSelectedShop] = useState<Barbershop | null>(null);
  const { t, lang } = useLang();
  const isRTL = lang === "fa";
  const dir = isRTL ? "rtl" : "ltr";
  const align = isRTL ? "text-right" : "text-left";

  const handleDirections = async (shop: Barbershop) => {
    const address = shop.address[lang];
    // Try to open in native maps app using Tauri opener
    try {
      // For macOS, use maps:// URL scheme
      // For other platforms, fall back to Google Maps URL
      const mapsUrl = `maps://?q=${encodeURIComponent(address)}`;
      const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

      try {
        await openUrl(mapsUrl);
      } catch {
        // If maps:// doesn't work, try Google Maps URL
        await openUrl(googleMapsUrl);
      }
    } catch (error) {
      console.error("Failed to open maps:", error);
    }
  };

  return (
    <section dir={dir} className={`pb-12 ` + align}>
      <h2 className="text-2xl font-bold mb-2 text-blue-700">{t.cut}</h2>
      <div className="grid gap-4">
        {BARBERSHOPS.map((shop) => (
          <CutCard
            key={shop.id}
            name={shop.name[lang]}
            address={shop.address[lang]}
            rating={shop.rating}
            reviewCount={shop.reviewCount}
            priceLevel={shop.priceLevel}
            distance={shop.distance[lang]}
            openNow={shop.openNow}
            phone={shop.phone}
            types={shop.types}
            onViewDetails={async () => {
              await haptics.cardTap();
              setSelectedShop(shop);
            }}
          />
        ))}
      </div>

      {/* Detail Modal */}
      {selectedShop && (
        <BarbershopDetail
          shop={selectedShop}
          onClose={async () => {
            await haptics.buttonPress();
            setSelectedShop(null);
          }}
          onDirections={async () => {
            await haptics.buttonPress();
            await handleDirections(selectedShop);
          }}
        />
      )}
    </section>
  );
}
