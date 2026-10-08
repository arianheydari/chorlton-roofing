export const site = {
  name: "Chorlton Roofing",
  phone: "07535 306120",
  phoneHref: "tel:+447535306120",
  whatsapp: "447535306120",
  street: "17 Floyd Avenue",
  locality: "Chorlton, Manchester",
  postcode: "M21 7LU",
  geo: { lat: 53.4296064, lng: -2.268137 },
  mapsUrl:
    "https://www.google.com/maps/place/Chorlton+Roofing/@53.4296064,-2.268137,15z/data=!4m6!3m5!1s0x487bad76696aee67:0x4a3af9e291d2521!8m2!3d53.4296064!4d-2.268137!16s%2Fg%2F11nw3hlrz_",
  rating: 5.0,
  reviewCount: 6,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export function whatsappHref(text = "Hi Chorlton Roofing, I need help with my roof.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

// Real Google reviews, copied word for word (October 2026).
export const reviews = [
  {
    name: "Manchester LVT",
    when: "2 weeks ago",
    text: "They came in 45 mins and repaired a large leak previously caused by the builder on my dormer. Good lads",
  },
  {
    name: "Adi",
    when: "2 days ago",
    text: "I used this guys few times now and they never failed. Always on time and always a good jobs. Keep it up guys 🫡",
  },
  {
    name: "Led Pushka",
    when: "6 days ago",
    text: "Excellent roofing service from Chorlton Roofing — professional, reliable, and highly skilled. Great quality of work and a friendly team; highly recommended!",
  },
  {
    name: "Thomas",
    when: "6 days ago",
    text: "Great service and excellent roofing work. Highly recommended!",
  },
];
