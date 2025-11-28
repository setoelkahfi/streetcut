import { useLang } from "../context/LanguageContext";

interface BarbershopDetailProps {
  shop: {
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
  };
  onClose: () => void;
  onDirections: () => void;
}

export default function BarbershopDetail({
  shop,
  onClose,
  onDirections,
}: BarbershopDetailProps) {
  const { lang } = useLang();
  const isRTL = lang === "fa";
  const dir = isRTL ? "rtl" : "ltr";

  const getPriceLevelSymbol = (level: number) => {
    return "$".repeat(level);
  };

  const getTranslation = (key: string) => {
    const translations: { [key: string]: { [lang: string]: string } } = {
      close: { fa: "بستن", en: "Close", sv: "Stäng" },
      call: { fa: "تماس", en: "Call", sv: "Ring" },
      directions: { fa: "مسیریابی", en: "Directions", sv: "Vägbeskrivning" },
      openNow: { fa: "باز است", en: "Open now", sv: "Öppet nu" },
      closed: { fa: "بسته است", en: "Closed", sv: "Stängt" },
      reviews: { fa: "نظرات", en: "reviews", sv: "recensioner" },
      priceLevel: { fa: "سطح قیمت", en: "Price Level", sv: "Prisnivå" },
      distanceAway: { fa: "فاصله", en: "away", sv: "bort" },
      about: { fa: "درباره", en: "About", sv: "Om" },
      services: { fa: "خدمات", en: "Services", sv: "Tjänster" },
      contact: { fa: "تماس", en: "Contact", sv: "Kontakt" },
      phoneNumber: {
        fa: "شماره تلفن",
        en: "Phone Number",
        sv: "Telefonnummer",
      },
      address: { fa: "آدرس", en: "Address", sv: "Adress" },
      openingHours: { fa: "ساعات کاری", en: "Opening Hours", sv: "Öppettider" },
      monday: { fa: "دوشنبه", en: "Monday", sv: "Måndag" },
      tuesday: { fa: "سه‌شنبه", en: "Tuesday", sv: "Tisdag" },
      wednesday: { fa: "چهارشنبه", en: "Wednesday", sv: "Onsdag" },
      thursday: { fa: "پنج‌شنبه", en: "Thursday", sv: "Torsdag" },
      friday: { fa: "جمعه", en: "Friday", sv: "Fredag" },
      saturday: { fa: "شنبه", en: "Saturday", sv: "Lördag" },
      sunday: { fa: "یکشنبه", en: "Sunday", sv: "Söndag" },
    };
    return translations[key]?.[lang] || key;
  };

  // Mock opening hours data
  const openingHours = [
    { day: getTranslation("monday"), hours: "09:00 - 18:00" },
    { day: getTranslation("tuesday"), hours: "09:00 - 18:00" },
    { day: getTranslation("wednesday"), hours: "09:00 - 18:00" },
    { day: getTranslation("thursday"), hours: "09:00 - 19:00" },
    { day: getTranslation("friday"), hours: "09:00 - 19:00" },
    { day: getTranslation("saturday"), hours: "10:00 - 16:00" },
    { day: getTranslation("sunday"), hours: getTranslation("closed") },
  ];

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        dir={dir}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp"
        onClick={(e) => e.stopPropagation()}
        style={{ scrollBehavior: "smooth" }}
      >
        {/* Header Image */}
        <div className="relative w-full h-64 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
          <div className="text-white text-8xl">💈</div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 transition-all shadow-lg"
            aria-label={getTranslation("close")}
          >
            <svg
              className="w-6 h-6 text-gray-800"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Title and Status */}
          <div className="mb-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {shop.name[lang]}
            </h2>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-gray-500">
                {shop.types.join(" • ")}
              </span>
              <span className="text-sm text-gray-400">•</span>
              <span
                className={`text-sm font-semibold ${
                  shop.openNow ? "text-green-600" : "text-red-600"
                }`}
              >
                {shop.openNow
                  ? getTranslation("openNow")
                  : getTranslation("closed")}
              </span>
            </div>
          </div>

          {/* Rating and Info */}
          <div className="flex items-center gap-4 mb-6 pb-6 border-b">
            <div className="flex items-center gap-1">
              <svg
                className="w-5 h-5 fill-yellow-400 text-yellow-400"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="font-bold text-lg text-gray-900">
                {shop.rating.toFixed(1)}
              </span>
            </div>
            <span className="text-sm text-gray-600">
              ({shop.reviewCount} {getTranslation("reviews")})
            </span>
            <span className="text-sm text-gray-400">•</span>
            <span className="text-sm font-semibold text-gray-700">
              {getPriceLevelSymbol(shop.priceLevel)}
            </span>
            <span className="text-sm text-gray-400">•</span>
            <span className="text-sm text-gray-600">
              {shop.distance[lang]} {getTranslation("distanceAway")}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              onClick={onDirections}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
              </svg>
              {getTranslation("directions")}
            </button>
            <a
              href={`tel:${shop.phone}`}
              className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {getTranslation("call")}
            </a>
          </div>

          {/* Contact Information */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              {getTranslation("contact")}
            </h3>

            {/* Address */}
            <div className="flex items-start gap-3 mb-3">
              <svg
                className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">
                  {getTranslation("address")}
                </p>
                <p className="text-sm text-gray-600">{shop.address[lang]}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3">
              <svg
                className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">
                  {getTranslation("phoneNumber")}
                </p>
                <a
                  href={`tel:${shop.phone}`}
                  className="text-sm text-blue-600 hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  {shop.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              {getTranslation("openingHours")}
            </h3>
            <div className="space-y-2">
              {openingHours.map((item, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span className="text-gray-600">{item.day}</span>
                  <span className="font-medium text-gray-900">
                    {item.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="pb-2">
            <h3 className="text-lg font-bold text-gray-900 mb-3">
              {getTranslation("services")}
            </h3>
            <div className="flex flex-wrap gap-2">
              {shop.types.map((type, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 px-3 py-1.5 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors"
                >
                  {type}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
