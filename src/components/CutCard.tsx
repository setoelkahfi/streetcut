import { openUrl } from "@tauri-apps/plugin-opener";
import { useLang } from "../context/LanguageContext";

interface CutCardProps {
  name: string;
  address: string;
  rating: number;
  reviewCount: number;
  priceLevel: number;
  distance: string;
  openNow: boolean;
  phone: string;
  types: string[];
  onViewDetails: () => void;
}

export default function CutCard({
  name,
  address,
  rating,
  reviewCount,
  priceLevel,
  distance,
  openNow,
  phone,
  types,
  onViewDetails,
}: CutCardProps) {
  const { lang } = useLang();
  const isRTL = lang === "fa";
  const dir = isRTL ? "rtl" : "ltr";

  const getPriceLevelSymbol = (level: number) => {
    return "$".repeat(level);
  };

  return (
    <div
      dir={dir}
      className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200 border border-gray-200 cursor-pointer"
      onClick={onViewDetails}
    >
      {/* Image placeholder */}
      <div className="w-full h-40 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
        <div className="text-white text-6xl">💈</div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Name and Types */}
        <div className="mb-2">
          <h3 className="font-bold text-lg text-gray-900 mb-1">{name}</h3>
          <p className="text-sm text-gray-500">{types.join(" • ")}</p>
        </div>

        {/* Rating and Reviews */}
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-1">
            <svg
              className="w-4 h-4 fill-yellow-400 text-yellow-400"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="font-semibold text-sm text-gray-900">
              {rating.toFixed(1)}
            </span>
          </div>
          <span className="text-sm text-gray-500">({reviewCount})</span>
          <span className="text-sm text-gray-400">•</span>
          <span className="text-sm text-gray-600">
            {getPriceLevelSymbol(priceLevel)}
          </span>
        </div>

        {/* Address */}
        <div className="flex items-start gap-2 mb-2">
          <svg
            className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <p className="text-sm text-gray-600">{address}</p>
        </div>

        {/* Distance and Status */}
        <div className="flex items-center gap-3 mb-3">
          <span className="text-sm text-gray-600">{distance}</span>
          <span className="text-sm text-gray-400">•</span>
          <div className="flex items-center gap-1">
            <svg
              className="w-4 h-4 text-gray-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span
              className={`text-sm font-medium ${
                openNow ? "text-green-600" : "text-red-600"
              }`}
            >
              {openNow
                ? lang === "fa"
                  ? "باز است"
                  : lang === "sv"
                    ? "Öppet nu"
                    : "Open now"
                : lang === "fa"
                  ? "بسته است"
                  : lang === "sv"
                    ? "Stängt"
                    : "Closed"}
            </span>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-2 mb-4">
          <svg
            className="w-4 h-4 text-gray-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <a
            href={`tel:${phone}`}
            className="text-sm text-blue-600 hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            {phone}
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails();
            }}
          >
            {lang === "fa"
              ? "مشاهده جزئیات"
              : lang === "sv"
                ? "Se detaljer"
                : "View Details"}
          </button>
          <button
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors text-sm"
            onClick={async (e) => {
              e.stopPropagation();
              try {
                // Try to open in native maps app
                const mapsUrl = `maps://?q=${encodeURIComponent(address)}`;
                const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  address,
                )}`;

                try {
                  await openUrl(mapsUrl);
                } catch {
                  // If maps:// doesn't work, try Google Maps URL
                  await openUrl(googleMapsUrl);
                }
              } catch (error) {
                console.error("Failed to open maps:", error);
              }
            }}
          >
            {lang === "fa"
              ? "مسیریابی"
              : lang === "sv"
                ? "Vägbeskrivning"
                : "Directions"}
          </button>
        </div>
      </div>
    </div>
  );
}
