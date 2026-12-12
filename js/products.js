/**
 * SPORTS ZONE - Product Catalog, Categories & Testimonials Data
 * Provides shared product data and formatting utilities across all pages.
 */

const SPORTS_CATEGORIES = [
  {
    name: "Football",
    tagline: "Match Balls & Turf Cleats",
    image: "images/football.jpg"
  },
  {
    name: "Cricket",
    tagline: "Willow Bats & Protective Gear",
    image: "images/cricket-bat.jpg"
  },
  {
    name: "Basketball",
    tagline: "Indoor & Street Hoops",
    image: "images/basketball.jpg"
  },
  {
    name: "Badminton",
    tagline: "Carbon Rackets & Shuttles",
    image: "images/badminton-racket.jpg"
  },
  {
    name: "Tennis",
    tagline: "Pro Frames & Court Balls",
    image: "images/tennis-racket.jpg"
  },
  {
    name: "Gym & Fitness",
    tagline: "Weights, Bands & Training",
    image: "images/dumbbells.jpg"
  },
  {
    name: "Running",
    tagline: "Cushioned Speed Footwear",
    image: "images/running-shoes.jpg"
  },
  {
    name: "Cycling",
    tagline: "Aero Helmets & Road Safety",
    image: "images/cycling-helmet.jpg"
  }
];

const PRODUCTS = [
  {
    id: 1,
    name: "Professional Football",
    category: "Football",
    price: 899,
    originalPrice: 1299,
    rating: 4.8,
    reviews: 214,
    popularity: 98,
    featured: true,
    isNew: false,
    onOffer: true,
    image: "images/football.jpg",
    shortDesc: "FIFA-inspired thermally bonded Size 5 match football for grass and turf.",
    description: "Engineered for true flight stability and responsive touch, the Sports Zone Professional Football features a textured PU micro-grain cover, reinforced bladder, and high-contrast geometric panels for superior visibility in any light.",
    specs: ["Size: Official Size 5", "Construction: Thermally Bonded 32-Panel", "Surface: Grass & Artificial Turf", "Weight: 425g - 445g"]
  },
  {
    id: 2,
    name: "Cricket Bat",
    category: "Cricket",
    price: 1499,
    originalPrice: 2199,
    rating: 4.9,
    reviews: 342,
    popularity: 99,
    featured: true,
    isNew: false,
    onOffer: true,
    image: "images/cricket-bat.jpg",
    shortDesc: "Seasoned willow blade with thick sweet spot and shock-absorbing green grip.",
    description: "Crafted for explosive stroke play, this full-size Cricket Bat delivers a balanced pick-up, pronounced edges, and a multi-piece cane handle wrapped in a high-tack emerald grip for confident boundary hitting.",
    specs: ["Grade: Select Kashmir Willow", "Weight: 1160g - 1200g", "Handle: Singapore Cane Full Length", "Ball Type: Leather & Hard Tennis"]
  },
  {
    id: 3,
    name: "Basketball",
    category: "Basketball",
    price: 799,
    originalPrice: 1099,
    rating: 4.7,
    reviews: 168,
    popularity: 91,
    featured: true,
    isNew: false,
    onOffer: true,
    image: "images/basketball.jpg",
    shortDesc: "Official Size 7 composite leather grip basketball for indoor & outdoor courts.",
    description: "Built with deep pebble channels for superior fingertip control, the Sports Zone Size 7 Basketball retains air pressure longer and stands up to rough asphalt as smoothly as polished hardwood.",
    specs: ["Size: Official Size 7 (29.5\")", "Material: Composite Grip Leather", "Channels: Deep Wide-Seam", "Use: Indoor & Outdoor Courts"]
  },
  {
    id: 4,
    name: "Badminton Racket",
    category: "Badminton",
    price: 1299,
    originalPrice: 1799,
    rating: 4.8,
    reviews: 195,
    popularity: 94,
    featured: true,
    isNew: false,
    onOffer: true,
    image: "images/badminton-racket.jpg",
    shortDesc: "Lightweight isometric graphite racket built for fast smashes and net control.",
    description: "Featuring an aerodynamic isometric head and high-modulus carbon shaft, this Badminton Racket reduces air drag for faster swing speeds and crisp shuttlecock placement during intense rallies.",
    specs: ["Frame: High-Modulus Carbon Graphite", "Weight: 4U (82g - 84g)", "Tension: Up to 28 lbs", "Includes: Full Protective Cover"]
  },
  {
    id: 5,
    name: "Tennis Racket",
    category: "Tennis",
    price: 1799,
    originalPrice: 2499,
    rating: 4.7,
    reviews: 129,
    popularity: 88,
    featured: true,
    isNew: false,
    onOffer: true,
    image: "images/tennis-racket.jpg",
    shortDesc: "Pre-strung 100 sq. in. graphite frame with vibration-dampened power sweet spot.",
    description: "Designed for all-court versatility, our Tennis Racket combines a lightweight graphite composite frame with an open 16x19 string pattern to help generate effortless topspin and clean baseline power.",
    specs: ["Head Size: 100 sq. in.", "Unstrung Weight: 285g", "String Pattern: 16 x 19", "Grip Size: L3 (4 3/8\")"]
  },
  {
    id: 6,
    name: "Gym Dumbbells Set",
    category: "Gym & Fitness",
    price: 1999,
    originalPrice: 2799,
    rating: 4.9,
    reviews: 276,
    popularity: 96,
    featured: true,
    isNew: false,
    onOffer: true,
    image: "images/dumbbells.jpg",
    shortDesc: "Anti-roll rubber-encased hex dumbbells with ergonomic knurled steel handles.",
    description: "Upgrade your home or studio strength training with this heavy-duty Gym Dumbbells Set. Noise-dampening rubber heads protect floors while contoured chrome-knurled grips keep every rep secure.",
    specs: ["Total Weight: 15 kg Pair (2 x 7.5 kg)", "Coating: Virgin Odor-Free Rubber", "Shape: Anti-Roll Hexagonal", "Handle: Ergonomic Chrome Knurled"]
  },
  {
    id: 7,
    name: "Running Shoes",
    category: "Running",
    price: 2499,
    originalPrice: 3499,
    rating: 4.8,
    reviews: 310,
    popularity: 97,
    featured: true,
    isNew: false,
    onOffer: true,
    image: "images/running-shoes.jpg",
    shortDesc: "Breathable engineered mesh runners with responsive dual-density foam cushioning.",
    description: "Built for road miles and tempo intervals, Sports Zone Running Shoes pair a ventilated knit upper with energy-returning EVA midsoles and high-abrasion rubber outsoles for confident wet-or-dry traction.",
    specs: ["Upper: 3D Breathable Mesh", "Midsole: Dual-Density Responsive Foam", "Drop: 8mm Heel-to-Toe", "Weight: 248g (UK 8)"]
  },
  {
    id: 8,
    name: "Cycling Helmet",
    category: "Cycling",
    price: 999,
    originalPrice: 1399,
    rating: 4.6,
    reviews: 142,
    popularity: 86,
    featured: true,
    isNew: false,
    onOffer: true,
    image: "images/cycling-helmet.jpg",
    shortDesc: "In-mold polycarbonate aero helmet with 22 airflow vents and rear dial fit.",
    description: "Stay cool and protected on every climb and commute. This lightweight in-mold Cycling Helmet pairs high-density EPS impact foam with washable anti-bacterial pads and a one-hand micro-adjust dial.",
    specs: ["Shell: In-Mold Polycarbonate + EPS", "Ventilation: 22 Airflow Channels", "Fit System: 360° Micro-Dial", "Weight: 245g"]
  },
  {
    id: 9,
    name: "Pro Turf Football Boots",
    category: "Football",
    price: 2199,
    originalPrice: 2999,
    rating: 4.8,
    reviews: 84,
    popularity: 90,
    featured: false,
    isNew: true,
    onOffer: true,
    image: "images/football-boots.jpg",
    shortDesc: "Lightweight synthetic speed cleats with multi-ground conical studs for explosive cuts.",
    description: "Engineered for quick acceleration and crisp ball control, these Pro Turf Football Boots feature a textured strike zone, supportive ankle collar, and durable multi-surface traction plate.",
    specs: ["Upper: Textured Microfiber", "Soleplate: Firm Ground / Artificial Grass", "Collar: Supportive Knit Fit", "Sizes: UK 6 to UK 11"]
  },
  {
    id: 10,
    name: "Pro Leather Cricket Gloves",
    category: "Cricket",
    price: 1149,
    originalPrice: 1599,
    rating: 4.7,
    reviews: 67,
    popularity: 85,
    featured: false,
    isNew: true,
    onOffer: true,
    image: "images/cricket-gloves.jpg",
    shortDesc: "Pittards-style soft leather palm batting gloves with dual-density finger armor.",
    description: "Maximum protection without sacrificing bat feel. Split-finger articulation, ventilated gussets, and reinforced thumb guards keep your hands cool and shielded against fast deliveries.",
    specs: ["Palm: Supple Sheep Leather", "Protection: Dual-Density Foam + Fiber Inserts", "Wrist: Wide Velcro Sweatband", "Hand: Right & Left Handed"]
  },
  {
    id: 11,
    name: "Apex Sports Duffel Bag",
    category: "Gym & Fitness",
    price: 1399,
    originalPrice: 1999,
    rating: 4.8,
    reviews: 93,
    popularity: 89,
    featured: false,
    isNew: true,
    onOffer: true,
    image: "images/gym-bag.jpg",
    shortDesc: "Water-resistant 40L training duffel with ventilated shoe compartment and bottle sleeve.",
    description: "Carry everything from gym clothes to match-day gear effortlessly. Features a reinforced waterproof base, separate ventilated footwear pocket, padded shoulder strap, and quick-access zip pockets.",
    specs: ["Capacity: 40 Liters", "Fabric: Water-Resistant Ripstop Polyester", "Compartments: Ventilated Shoe + Wet Pocket", "Straps: Padded Detachable"]
  },
  {
    id: 12,
    name: "PowerFlex Resistance Bands",
    category: "Gym & Fitness",
    price: 649,
    originalPrice: 999,
    rating: 4.9,
    reviews: 158,
    popularity: 92,
    featured: false,
    isNew: true,
    onOffer: true,
    image: "images/resistance-bands.jpg",
    shortDesc: "5-level progressive resistance loop & tube set for mobility, strength, and warm-ups.",
    description: "Train anywhere with this versatile 5-level Resistance Bands kit. Crafted from snap-resistant natural latex for full-body toning, athletic conditioning, and injury-prevention mobility work.",
    specs: ["Levels: 5 Progressive Resistances (5kg - 35kg)", "Material: Heavy-Duty Natural Latex", "Includes: Carry Pouch & Exercise Guide", "Use: Home, Gym & Travel"]
  }
];

const TESTIMONIALS = [
  {
    name: "Aarav Sharma",
    role: "Club Footballer, Bengaluru",
    rating: 5,
    image: "images/customer-1.jpg",
    quote: "Ordered the Professional Football and Pro Turf Boots — the grip and ball flight are phenomenal. Delivery arrived in two days with zero hassle."
  },
  {
    name: "Priya Nair",
    role: "Badminton & Fitness Coach, Kochi",
    rating: 5,
    image: "images/customer-2.jpg",
    quote: "Sports Zone is my go-to store for training equipment. The Badminton Racket feels feather-light, and the Dumbbells Set is rock solid for our studio."
  },
  {
    name: "Rohan Verma",
    role: "Marathon Runner & Cyclist, Pune",
    rating: 5,
    image: "images/customer-3.jpg",
    quote: "The Running Shoes gave me great cushioning right out of the box, and the Cycling Helmet vents brilliantly on humid morning rides. Worth every rupee!"
  }
];

/**
 * Format number as Indian Rupees (₹1,499)
 */
function formatINR(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}

/**
 * Calculate discount percentage
 */
function getDiscountPercent(originalPrice, price) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/**
 * Generate HTML string for star ratings
 */
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  let html = "";
  for (let i = 0; i < full; i++) html += '<i class="fa-solid fa-star"></i>';
  if (half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
  for (let i = 0; i < empty; i++) html += '<i class="fa-regular fa-star"></i>';
  return html;
}

/**
 * Find product by numeric ID
 */
function getProductById(id) {
  return PRODUCTS.find((p) => p.id === Number(id)) || null;
}
