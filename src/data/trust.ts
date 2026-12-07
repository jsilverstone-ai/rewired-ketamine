import { IV_PROTOCOLS } from "./pricing";

// Homepage trust signals. Everything that may need updating lives here.

/** Care team shown on the homepage. Name + credentials are copied word-for-word from /providers. */
export const CARE_TEAM = [
  {
    name: "Jacob Silverstone, DPM",
    roleEn: "Medical Director",
    roleEs: "Director Médico",
    photo: "/providers/jacob-silverstone.jpg",
    altEn: "Jacob Silverstone, DPM - Medical Director at Rewired Ketamine in Aventura",
    altEs: "Jacob Silverstone, DPM - Director Médico en Rewired Ketamine en Aventura",
  },
  {
    name: "Kelsey Vivatson, PMHNP-BC, APRN",
    roleEn: "Clinical Director",
    roleEs: "Directora Clínica",
    photo: "/providers/kelsey-vivatson.jpg",
    altEn: "Kelsey Vivatson, PMHNP-BC, APRN - Clinical Director at Rewired Ketamine in Aventura",
    altEs: "Kelsey Vivatson, PMHNP-BC, APRN - Directora Clínica en Rewired Ketamine en Aventura",
  },
];

/** Google rating line. Update RATING / COUNT when the Google Business Profile changes. */
export const GOOGLE_REVIEWS = {
  rating: "5.0",
  count: 106,
  // Same place URL the homepage "Read all reviews on Google" link uses.
  url: "https://www.google.com/maps/place/Rewired+Ketamine/@25.9730993,-80.1475594,17z/data=!3m1!4b1!4m6!3m5!1s0x88d9ad36917b816d:0x35046cce92dab559!8m2!3d25.9730993!4d-80.1449845!16s%2Fg%2F11srrh9xgl?entry=ttu",
};

/** Lowest published single-session IV price: the "Single Session" price of the posted mental-health protocol on the cost page. */
export const IV_STARTING_PRICE = Math.min(...IV_PROTOCOLS.map((p) => p.single));
