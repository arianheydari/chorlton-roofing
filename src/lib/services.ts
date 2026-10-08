export type Service = {
  slug: string;
  name: string;
  short: string;
  line: string;
  image: string;
  imageAlt: string;
  intro: string[];
  signs: string[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "emergency-roof-repairs",
    name: "Emergency roof repairs",
    short: "Leaks, storm damage and water coming through the ceiling — day or night.",
    line: "Water coming in? We pick up 24 hours a day.",
    image: "/images/service-emergency.jpg",
    imageAlt: "Roofer working on a wet slate roof at night by torchlight",
    intro: [
      "A roof leak never waits for office hours. Storms lift slates at 2am, gutters overflow on a Sunday, and a small drip turns into a stained ceiling by morning.",
      "We answer the phone 24 hours a day. When water is coming in, we make the roof safe first — a temporary cover, a re-seated slate, a cleared outlet — then we come back and do the permanent repair properly.",
    ],
    signs: [
      "Water dripping through a ceiling or light fitting",
      "Slates or ridge tiles lying in the garden after wind",
      "A wet patch on a bedroom ceiling that grows after rain",
      "Water pouring over the gutter instead of down the pipe",
    ],
    steps: [
      { title: "Call us", text: "Ring or WhatsApp a photo. We tell you straight away if it can wait or if we need to come now." },
      { title: "Make it safe", text: "We stop the water getting in with a temporary repair or cover." },
      { title: "Find the cause", text: "We trace the leak back to where it starts — it is often not right above the drip." },
      { title: "Fix it for good", text: "We agree the permanent repair and price with you before we start." },
    ],
    faqs: [
      { q: "Do you really come out at night?", a: "Yes. We are open 24 hours. If water is coming into your home, call us — do not wait for a form or an email." },
      { q: "What should I do while I wait?", a: "Put a bucket under the drip and move electrics away. If water is near a light fitting, switch that circuit off at the fuse box. Do not go up a ladder in the wet or the dark." },
      { q: "Is a temporary repair enough?", a: "It stops the damage getting worse. We then come back in daylight to fix the cause properly." },
    ],
  },
  {
    slug: "slate-and-tile-repairs",
    name: "Slate & tile repairs",
    short: "Slipped, cracked and missing slates, ridge tiles and valleys.",
    line: "One loose slate lets in more rain than you think.",
    image: "/images/service-slate.jpg",
    imageAlt: "Gloved hands fixing a new Welsh slate onto a roof",
    intro: [
      "Most of the houses around Chorlton have Welsh slate roofs that are over a hundred years old. Slate itself lasts for generations — it is the nails that rust through and let slates slip.",
      "We replace slipped and broken slates with matching reclaimed or new slate, re-bed or dry-fix ridge tiles, and repair valleys so the roof keeps its character and stays dry.",
    ],
    signs: [
      "A slate that sits lower than the ones around it",
      "Pieces of slate on the path or in the gutter",
      "Gaps along the ridge or cracked mortar on ridge tiles",
      "Daylight visible through the roof from the loft",
    ],
    steps: [
      { title: "Inspect", text: "We check the roof up close and take photos so you can see what we see." },
      { title: "Match", text: "We match your slate or tile — reclaimed where it suits the house." },
      { title: "Repair", text: "Slipped slates go back on with copper or stainless hooks that will not rust." },
      { title: "Check", text: "We check the rest of the roof and clear the gutters before we leave." },
    ],
    faqs: [
      { q: "Do I need a new roof, or just a repair?", a: "Usually a repair. If more than a few slates are slipping across the roof, the nails are failing everywhere — we will show you photos and explain the options honestly." },
      { q: "Can you match old Welsh slate?", a: "Yes. We use reclaimed slate when a new one would stand out." },
      { q: "Do you need scaffolding?", a: "Small repairs can often be done from a roof ladder or tower. We tell you before we start if scaffolding is needed." },
    ],
  },
  {
    slug: "flat-roofing",
    name: "Flat roofs",
    short: "EPDM rubber, GRP fibreglass and felt — dormers, extensions and garages.",
    line: "Flat roofs fail at the edges first. We start there.",
    image: "/images/service-flat-roof.jpg",
    imageAlt: "New black rubber flat roof on a rear dormer",
    intro: [
      "Loft dormers, back extensions, bay tops and garages — south Manchester has thousands of flat roofs, and many were built quickly. Water sits, felt cracks, and leaks find their way in at the edges and around upstands.",
      "We repair flat roofs where a repair makes sense, and replace them with EPDM rubber or GRP fibreglass when it does not. Both are seamless, long-lasting and handle Manchester rain well.",
    ],
    signs: [
      "Puddles that stay on the roof for days after rain",
      "Blisters, splits or cracks in the felt",
      "Damp patches near the edge of a dormer or extension ceiling",
      "Moss or plants growing on the roof",
    ],
    steps: [
      { title: "Survey", text: "We check the deck, the edges and where the roof meets the wall." },
      { title: "Choose", text: "We explain rubber, fibreglass or felt for your roof and your budget." },
      { title: "Build", text: "Old covering off, deck checked, new roof laid with proper edge trims." },
      { title: "Finish", text: "Upstands and flashings sealed so the edges stay dry." },
    ],
    faqs: [
      { q: "Rubber or fibreglass?", a: "EPDM rubber is quick to lay and very forgiving. GRP fibreglass is rigid and good for roofs you walk on. We recommend one for your roof and tell you why." },
      { q: "Can you fix a leak on a dormer someone else built?", a: "Yes. Many leaks we fix come from dormers built without proper flashing at the sides." },
      { q: "How long does a new flat roof take?", a: "Most small flat roofs take one to two days, depending on the weather and the size." },
    ],
  },
  {
    slug: "chimney-repairs",
    name: "Chimneys & leadwork",
    short: "Repointing, flashing, pots, cowls and removals.",
    line: "Most 'roof' leaks start at the chimney.",
    image: "/images/service-chimney.jpg",
    imageAlt: "Repointed red brick chimney stack with new lead flashing",
    intro: [
      "Chimney stacks take the worst of the weather. Mortar washes out, lead flashing lifts, and water runs down inside the stack into bedrooms below.",
      "We repoint stacks, replace and dress lead flashing, refit pots and cowls, and take down chimneys that are no longer used — then make good the roof underneath.",
    ],
    signs: [
      "Damp on the chimney breast inside the house",
      "Crumbling mortar or loose bricks on the stack",
      "Lead flashing that has lifted or come away",
      "A chimney pot that leans or rocks in the wind",
    ],
    steps: [
      { title: "Inspect", text: "We look at the stack, the pots and the leadwork — with photos for you." },
      { title: "Plan", text: "We tell you if it needs repointing, new lead, or both." },
      { title: "Repair", text: "Clean, careful work with lead dressed tight to the slate." },
      { title: "Protect", text: "Cowls or caps fitted to unused flues to keep rain out." },
    ],
    faqs: [
      { q: "Can you take a chimney down?", a: "Yes. We remove unused stacks and close the roof over properly. We check first that the stack is not shared with a neighbour's working fire." },
      { q: "Why does my chimney breast get damp?", a: "Usually failed flashing, washed-out mortar or an uncapped flue. We find which one it is before we fix anything." },
      { q: "Do you do lead valleys too?", a: "Yes. Lead valleys and flashings are part of every chimney and slate job we do." },
    ],
  },
  {
    slug: "gutters-fascias-soffits",
    name: "Gutters, fascias & soffits",
    short: "Clearing, repairs and full replacement in uPVC or cast-iron style.",
    line: "A blocked gutter can rot a wall in one winter.",
    image: "/images/service-gutters.jpg",
    imageAlt: "New black gutter and fascia on a red brick house in the rain",
    intro: [
      "Gutters carry tonnes of water off your roof every year. When they block or sag, that water runs down the brickwork, into the walls and under the roof edge.",
      "We clear and repair gutters, fix leaking joints and replace rotten fascias and soffits — in uPVC, or cast-iron style to suit a Victorian house.",
    ],
    signs: [
      "Water spilling over the gutter in heavy rain",
      "Green stains or damp patches on the outside wall",
      "Plants growing out of the gutter",
      "Soft, flaking or rotten wooden fascia boards",
    ],
    steps: [
      { title: "Clear", text: "We clear the gutters and test every downpipe." },
      { title: "Repair", text: "Leaking joints sealed, brackets fixed, falls corrected." },
      { title: "Replace", text: "Rotten boards replaced in uPVC or timber." },
      { title: "Tidy", text: "All waste bagged and taken away." },
    ],
    faqs: [
      { q: "How often should gutters be cleared?", a: "Once a year for most houses. Twice if you have big trees nearby — common across Chorlton and Didsbury." },
      { q: "Can you match cast-iron gutters?", a: "Yes. We can fit cast-iron style gutters that look right on a period house." },
      { q: "Do I need scaffolding for fascias?", a: "Often a tower is enough for one or two storeys. We tell you before we start." },
    ],
  },
  {
    slug: "new-roofs",
    name: "New roofs",
    short: "Full strip and re-roof in natural slate or tile.",
    line: "Done once. Done properly. Good for decades.",
    image: "/images/service-new-roof.jpg",
    imageAlt: "Roof halfway through a re-roof with new slates and battens",
    intro: [
      "When nails have failed across the whole roof, repairs stop making sense. A re-roof replaces the battens, membrane and fixings, and puts your slate or tile back on — or new slate where needed.",
      "We plan every re-roof with you: materials, scaffolding, timings and what happens if the weather turns. You get one clear price before any work starts.",
    ],
    signs: [
      "Slates slipping in many places, not just one or two",
      "Repeated repairs in the last few years",
      "Sagging between the rafters, seen from the street",
      "No membrane in the loft — just the underside of the slates",
    ],
    steps: [
      { title: "Survey", text: "A full inspection of the roof and loft with photos." },
      { title: "Price", text: "One clear, written price with the materials listed." },
      { title: "Strip & rebuild", text: "New membrane, battens and fixings, then slate or tile back on." },
      { title: "Hand over", text: "Final photos and a walk-through of the work with you." },
    ],
    faqs: [
      { q: "Can you reuse my old slates?", a: "Often, yes. Good Welsh slate can be reused. We sort them and make up any shortfall with matching reclaimed slate." },
      { q: "How long does a re-roof take?", a: "A typical terraced house takes about one to two weeks, depending on the weather." },
      { q: "Will you protect the house if it rains?", a: "Yes. The roof is covered at the end of every day." },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
