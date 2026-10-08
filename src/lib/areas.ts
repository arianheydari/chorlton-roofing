import { site } from "./site";

export type Area = {
  slug: string;
  name: string;
  postcodes: string[];
  lat: number;
  lng: number;
  image: "terrace" | "semi" | "villa";
  homes: string;
  intro: string;
  issues: { title: string; text: string }[];
  roads: string[];
  nearby: string[];
};

export const areas: Area[] = [
  {
    slug: "chorlton",
    name: "Chorlton",
    postcodes: ["M21"],
    lat: 53.4413,
    lng: -2.2777,
    image: "terrace",
    homes: "Victorian and Edwardian terraces and semis with Welsh slate roofs, many with loft dormers.",
    intro:
      "Chorlton is home. Our base is on Floyd Avenue, so most jobs here are a few minutes away. We know these roofs well: old Welsh slate, tall shared chimney stacks, and a lot of loft conversions added over the years.",
    issues: [
      { title: "Nail fatigue", text: "Century-old slate roofs where the nails have rusted and slates start to slip one by one." },
      { title: "Dormer leaks", text: "Loft dormers with weak side flashings that let water in at the cheeks." },
      { title: "Shared stacks", text: "Chimney stacks on the party wall that need care and a word with the neighbours." },
    ],
    roads: ["Beech Road", "Wilbraham Road", "Barlow Moor Road", "Manchester Road"],
    nearby: ["whalley-range", "stretford", "didsbury"],
  },
  {
    slug: "didsbury",
    name: "Didsbury",
    postcodes: ["M20"],
    lat: 53.4166,
    lng: -2.231,
    image: "villa",
    homes: "Large Victorian semis and villas with steep slate roofs, decorative ridges and big chimneys.",
    intro:
      "Didsbury's big period houses have complicated roofs — valleys, hips, bays and several chimney stacks each. They are beautiful, and they need someone who takes the time to match the slate and the detail.",
    issues: [
      { title: "Lead valleys", text: "Long lead valleys between roof slopes that split with age and leak into the top floor." },
      { title: "Decorative ridges", text: "Old terracotta ridge tiles that need re-bedding without losing the original pattern." },
      { title: "Tree debris", text: "Mature trees that fill gutters and valleys every autumn." },
    ],
    roads: ["Lapwing Lane", "Palatine Road", "Wilmslow Road", "School Lane"],
    nearby: ["withington", "chorlton", "fallowfield"],
  },
  {
    slug: "withington",
    name: "Withington",
    postcodes: ["M20"],
    lat: 53.4337,
    lng: -2.2297,
    image: "terrace",
    homes: "Victorian terraces, many rented, with rear outriggers and flat-roof back extensions.",
    intro:
      "Withington has rows of Victorian terraces and lots of rental homes. Landlords need quick, clear repairs with photos, and tenants need a roofer who turns up when they say they will.",
    issues: [
      { title: "Outrigger roofs", text: "Small rear roofs on the back kitchen that are easy to forget until they leak." },
      { title: "Flat extensions", text: "Old felt flat roofs on back extensions that crack and pond water." },
      { title: "Gutter joints", text: "Leaking gutter joints that stain the brickwork down the back of the house." },
    ],
    roads: ["Wilmslow Road", "Mauldeth Road", "Burton Road", "Copson Street"],
    nearby: ["didsbury", "fallowfield", "chorlton"],
  },
  {
    slug: "whalley-range",
    name: "Whalley Range",
    postcodes: ["M16"],
    lat: 53.452,
    lng: -2.256,
    image: "villa",
    homes: "Grand Victorian villas, many in a conservation area, with gables, turrets and tall stacks.",
    intro:
      "Whalley Range has some of the finest Victorian houses in Manchester. Many sit in a conservation area, so repairs need to look right as well as keep the rain out.",
    issues: [
      { title: "Matching materials", text: "Repairs that must match the original slate, ridge and leadwork." },
      { title: "Tall stacks", text: "High chimney stacks that take the full force of the weather." },
      { title: "Complex roofs", text: "Gables, hips and valleys meeting in places water loves to find." },
    ],
    roads: ["Upper Chorlton Road", "Withington Road", "Demesne Road", "College Road"],
    nearby: ["chorlton", "old-trafford", "fallowfield"],
  },
  {
    slug: "stretford",
    name: "Stretford",
    postcodes: ["M32"],
    lat: 53.4466,
    lng: -2.3087,
    image: "semi",
    homes: "1920s–30s semis with hipped tile roofs, plus Victorian terraces near the centre.",
    intro:
      "Stretford has lots of between-the-wars semis with hipped tiled roofs. These roofs are strong, but the hip and ridge tiles, the valleys and the bay roofs at the front all need attention with age.",
    issues: [
      { title: "Hip and ridge tiles", text: "Mortar on hips and ridges that cracks and lets tiles loosen in the wind." },
      { title: "Bay roofs", text: "Small lead or felt roofs over front bays that leak into the front room." },
      { title: "Concrete tiles", text: "Heavy concrete tiles that have lost their surface and soak up water." },
    ],
    roads: ["Chester Road", "Edge Lane", "King Street", "Kingsway"],
    nearby: ["chorlton", "sale", "old-trafford"],
  },
  {
    slug: "sale",
    name: "Sale",
    postcodes: ["M33"],
    lat: 53.4244,
    lng: -2.322,
    image: "semi",
    homes: "A mix of Victorian and Edwardian semis and 1930s homes with slate and tile roofs.",
    intro:
      "Sale is just over the Mersey from our base. It has a real mix of roofs — slate on the older streets, clay and concrete tile on the newer ones — and we work on all of them.",
    issues: [
      { title: "Mixed roofs", text: "Extensions with a different roof covering from the main house, and leaks where they meet." },
      { title: "Fascias and soffits", text: "Old timber fascia boards that rot and let the gutter sag." },
      { title: "Storm damage", text: "Open ground near the Mersey that lets the wind get under the edge of the roof." },
    ],
    roads: ["Washway Road", "Northenden Road", "Marsland Road", "Harboro Road"],
    nearby: ["stretford", "chorlton", "didsbury"],
  },
  {
    slug: "old-trafford",
    name: "Old Trafford",
    postcodes: ["M16"],
    lat: 53.458,
    lng: -2.285,
    image: "terrace",
    homes: "Victorian terraces with slate roofs, rear outriggers and many flat-roof extensions.",
    intro:
      "Old Trafford's terraced streets have the classic Manchester roof: Welsh slate at the front, a small outrigger roof at the back, and often a flat-roof kitchen extension below it.",
    issues: [
      { title: "Back roofs", text: "Outrigger and extension roofs that leak where they meet the main wall." },
      { title: "Slipped slates", text: "Old slate roofs where the nails have given up." },
      { title: "Chimney flashing", text: "Lead around shared chimney stacks that has lifted or split." },
    ],
    roads: ["Seymour Grove", "Ayres Road", "Northumberland Road", "Shrewsbury Street"],
    nearby: ["whalley-range", "stretford", "chorlton"],
  },
  {
    slug: "fallowfield",
    name: "Fallowfield",
    postcodes: ["M14"],
    lat: 53.443,
    lng: -2.218,
    image: "terrace",
    homes: "Victorian and Edwardian terraces and semis, many shared houses with dormers and extensions.",
    intro:
      "Fallowfield has a lot of shared and rented houses. Many have had dormers and extensions added, and those joins are where most of the leaks we see here start.",
    issues: [
      { title: "Dormer cheeks", text: "Side walls of dormers where the flashing was never done properly." },
      { title: "Flat roofs", text: "Felt roofs on rear extensions near the end of their life." },
      { title: "Gutters", text: "Blocked gutters that nobody in a shared house thinks to check." },
    ],
    roads: ["Wilmslow Road", "Platt Lane", "Ladybarn Lane", "Moseley Road"],
    nearby: ["withington", "didsbury", "whalley-range"],
  },
];

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}

// Straight-line distance from our base, in miles.
export function milesFromBase(area: Pick<Area, "lat" | "lng">) {
  const r = 3958.8;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(area.lat - site.geo.lat);
  const dLng = toRad(area.lng - site.geo.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(site.geo.lat)) * Math.cos(toRad(area.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * r * Math.asin(Math.sqrt(a));
}

// Postcode districts we cover. Areas without a page still get a "yes".
export const coveredDistricts: Record<string, string> = {
  M13: "Longsight & Ardwick",
  M14: "Fallowfield & Moss Side",
  M15: "Hulme",
  M16: "Whalley Range & Old Trafford",
  M19: "Levenshulme & Burnage",
  M20: "Didsbury & Withington",
  M21: "Chorlton",
  M22: "Northenden & Wythenshawe",
  M23: "Baguley",
  M32: "Stretford",
  M33: "Sale",
  M41: "Urmston",
};
