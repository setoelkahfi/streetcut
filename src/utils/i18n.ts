export interface Translation {
  appName: string;
  home: string;
  cut: string;
  services: string;
  bookings: string;
  profile: string;
  welcome: string;
  welcomePersonal: (name: string) => string;
  homeDesc: string;
  bookNow: string;
  viewServices: string;
  back: string;
  bookingConfirmed: string;
  user: string;
  guest: string;
  myBookings: string;
  noBookings: string;
  selectService: string;
  selectTime: string;
  confirm: string;
  cancel: string;
  service: string;
  date: string;
  time: string;
  price: string;
  duration: string;
  contactUs: string;
  phoneNumber: string;
  location: string;
  viewOnMap: string;
  aboutUs: string;
  ourServices: string;
  haircut: string;
  beardTrim: string;
  fullService: string;
  kidsHaircut: string;
  bookingSuccess: string;
  bookingError: string;
  textToBook: string;
  oAuthLoginExplanation: string;
  googleOAuthLogin: string;
  appleOAuthLogin: string;
  logout: string;
}

export type SupportedLanguage = "fa" | "en" | "sv";

export const translations: Record<SupportedLanguage, Translation> = {
  fa: {
    appName: "هاگرستن استریت کات",
    home: "خانه",
    cut: "برش",
    services: "خدمات",
    bookings: "رزرو‌ها",
    profile: "پروفایل",
    welcome: "به هاگرستن استریت کات خوش آمدید!",
    welcomePersonal: (name) => `به رومی خوش آمد, ${name}!`,
    homeDesc: "بهترین آرایشگاه در جنوب استکهلم",
    bookNow: "رزرو نوبت",
    viewServices: "مشاهده خدمات",
    back: "← بازگشت",
    bookingConfirmed: "رزرو شما تایید شد! 🎉",
    user: "نام کاربر",
    guest: "مهمان",
    myBookings: "رزرو‌های من",
    noBookings: "هیچ رزروی وجود ندارد",
    selectService: "انتخاب خدمت",
    selectTime: "انتخاب زمان",
    confirm: "تایید",
    cancel: "لغو",
    service: "خدمت",
    date: "تاریخ",
    time: "زمان",
    price: "قیمت",
    duration: "مدت زمان",
    contactUs: "تماس با ما",
    phoneNumber: "+46 72-853 82 88",
    location: "موقعیت",
    viewOnMap: "مشاهده در نقشه",
    aboutUs: "درباره ما",
    ourServices: "خدمات ما",
    haircut: "اصلاح مو",
    beardTrim: "اصلاح ریش",
    fullService: "خدمات کامل",
    kidsHaircut: "اصلاح مو کودکان",
    bookingSuccess: "رزرو با موفقیت انجام شد!",
    bookingError: "خطا در رزرو. لطفاً دوباره تلاش کنید.",
    textToBook: "برای رزرو پیامک بفرستید",
    oAuthLoginExplanation: "برای مشاهده رزرو خود وارد شوید.",
    googleOAuthLogin: "ورود با گوگل",
    appleOAuthLogin: "با اپل وارد شوید",
    logout: "خروج از سیستم",
  },
  en: {
    appName: "Hägersten StreetCut",
    home: "Home",
    cut: "Cut",
    services: "Services",
    bookings: "Bookings",
    profile: "Profile",
    welcome: "Welcome to Hägersten StreetCut!",
    welcomePersonal: (name) => `Welcome to Hägersten StreetCut, ${name}!`,
    homeDesc: "The best barber shop in South Stockholm",
    bookNow: "Book Now",
    viewServices: "View Services",
    back: "← Back",
    bookingConfirmed: "Your booking is confirmed! 🎉",
    user: "Username",
    guest: "Guest",
    myBookings: "My Bookings",
    noBookings: "No bookings yet",
    selectService: "Select Service",
    selectTime: "Select Time",
    confirm: "Confirm",
    cancel: "Cancel",
    service: "Service",
    date: "Date",
    time: "Time",
    price: "Price",
    duration: "Duration",
    contactUs: "Contact Us",
    phoneNumber: "+46 72-853 82 88",
    location: "Location",
    viewOnMap: "View on Map",
    aboutUs: "About Us",
    ourServices: "Our Services",
    haircut: "Haircut",
    beardTrim: "Beard Trim",
    fullService: "Full Service",
    kidsHaircut: "Kids Haircut",
    bookingSuccess: "Booking successful!",
    bookingError: "Booking error. Please try again.",
    textToBook: "Text to book",
    oAuthLoginExplanation: "Login to see your booking.",
    googleOAuthLogin: "Login with Google",
    appleOAuthLogin: "Sign in with Apple",
    logout: "Log out",
  },
  sv: {
    appName: "Hägersten StreetCut",
    home: "Hem",
    cut: "Cut",
    services: "Tjänster",
    bookings: "Bokningar",
    profile: "Profil",
    welcome: "Välkommen till Hägersten StreetCut!",
    welcomePersonal: (name) => `Välkommen till Hägersten StreetCut, ${name}!`,
    homeDesc: "Den bästa frisören i södra Stockholm",
    bookNow: "Boka nu",
    viewServices: "Visa tjänster",
    back: "← Tillbaka",
    bookingConfirmed: "Din bokning är bekräftad! 🎉",
    user: "Användarnamn",
    guest: "Gäst",
    myBookings: "Mina bokningar",
    noBookings: "Inga bokningar ännu",
    selectService: "Välj tjänst",
    selectTime: "Välj tid",
    confirm: "Bekräfta",
    cancel: "Avbryt",
    service: "Tjänst",
    date: "Datum",
    time: "Tid",
    price: "Pris",
    duration: "Varaktighet",
    contactUs: "Kontakta oss",
    phoneNumber: "+46 72-853 82 88",
    location: "Plats",
    viewOnMap: "Visa på karta",
    aboutUs: "Om oss",
    ourServices: "Våra tjänster",
    haircut: "Klippning",
    beardTrim: "Skäggtrimning",
    fullService: "Fullständig service",
    kidsHaircut: "Barnklippning",
    bookingSuccess: "Bokning lyckades!",
    bookingError: "Bokningsfel. Försök igen.",
    textToBook: "SMS för att boka",
    oAuthLoginExplanation: "Logga in för att se din bokning.",
    googleOAuthLogin: "Logga in på Google",
    appleOAuthLogin: "Logga in på Apple",
    logout: "Loga ut",
  },
};
