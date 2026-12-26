/** Store identity used by the UI and by search engine metadata. */
export const site = {
  name: "آیفونیا",
  latinName: "Iphoniyaa",
  /** Public origin without a trailing slash. Set NEXT_PUBLIC_SITE_URL before building for production. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, ""),
  title: "آیفونیا | خرید قطعات موبایل نو، استوک و کارکرده",
  description:
    "فروشگاه اینترنتی آیفونیا: خرید قطعات موبایل شامل تاچ و ال‌سی‌دی، باتری، دوربین، برد شارژ و درب پشت برای آیفون، سامسونگ و شیائومی.",
};
