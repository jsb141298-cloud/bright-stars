// Edit this file to change prices, availability, travel charge or exam date. No other code needs touching.
export default {
  // Prices in pounds. "standalone" = single bookings, "packages" = fixed package prices.
  prices: {
    online: { standalone: { 1: 25, 2: 45 }, packages: { 6: 120, 12: 230, 24: 450, 36: 650 } },
    face:   { standalone: { 1: 32, 2: 55 }, packages: { 6: 140, 12: 270, 24: 520, 36: 750 } }
  },
  modeNames: { online: "Online", face: "Face-to-face" },
  minRate: 18,                                   // no hour may cost less than this
  availability: {
    oneToOne: "Spaces available for one-to-one tuition",
    group: "Group tuition is currently fully booked. Ask to join the waiting list."
  },
  travelCharge: null,        // face-to-face only, e.g. { amount: 5, note: "per visit outside Hayes" }. null = not shown
  satsExamDate: null,        // e.g. "2027-05-10". null = assume 12 or more weeks remain
  // Fill these in when they are true. The "Your tutor" section only appears once something is set.
  trust: { tutorName: "", tutorBio: "", dbsChecked: false, insured: false },
  googleTagId: "AW-18565924609",   // Google Ads tag. Loads on every visit in consent mode (no cookies until a visitor clicks Accept on the cookie banner)
  adsConversion: "AW-18565924609/RPR5CIWWz8IdEIGO9pRF",             // paste the send_to value from Google Ads, format "AW-18565924609/<label>". Empty = no conversion is sent
  whatsappConversion: "",   // optional secondary Google Ads conversion for WhatsApp clicks, format "AW-18565924609/<label>". Empty = click is still logged as a "whatsapp_click" event only
  phoneConversion: "",      // optional secondary Google Ads conversion for phone clicks, same format. Empty = logged as a "phone_click" event only
  whatsapp: "447810814257",
  email: "info@brightstarslearning.co.uk"
};
