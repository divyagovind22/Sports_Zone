/* =====================================================================
   SPORTS ZONE — Product Catalog, Categories, Brands & Coupons Data
   Note: Illustrative frontend catalog data for demo store showcase.
   Replace with verified live inventory SKUs before commercial launch.
   ===================================================================== */

window.SZ_CATEGORIES = [
  {
    slug: 'cricket',
    name: 'Cricket',
    image: 'assets/images/categories/cricket.jpg',
    tagline: 'English & Kashmir willow bats, leather balls, and pads.',
    icon: 'fa-solid fa-baseball-bat-ball'
  },
  {
    slug: 'football',
    name: 'Football',
    image: 'assets/images/categories/football.jpg',
    tagline: 'Match balls, turf boots, cones, and training kits.',
    icon: 'fa-solid fa-futbol'
  },
  {
    slug: 'basketball',
    name: 'Basketball',
    image: 'assets/images/categories/basketball.jpg',
    tagline: 'Indoor/outdoor composite balls for court control.',
    icon: 'fa-solid fa-basketball'
  },
  {
    slug: 'badminton',
    name: 'Badminton',
    image: 'assets/images/categories/badminton.jpg',
    tagline: 'Carbon-graphite rackets and feather shuttlecocks.',
    icon: 'fa-solid fa-shuttlecock'
  },
  {
    slug: 'gym-equipment',
    name: 'Gym Equipment',
    image: 'assets/images/categories/gym-equipment.jpg',
    tagline: 'Hex dumbbells, kettlebells, and home strength gear.',
    icon: 'fa-solid fa-dumbbell'
  },
  {
    slug: 'fitness-accessories',
    name: 'Fitness Accessories',
    image: 'assets/images/categories/fitness-accessories.jpg',
    tagline: 'Resistance bands, speed ropes, rollers, and gloves.',
    icon: 'fa-solid fa-heart-pulse'
  },
  {
    slug: 'running-shoes',
    name: 'Running Shoes',
    image: 'assets/images/categories/running-shoes.jpg',
    tagline: 'Cushioned road racers and high-grip trail runners.',
    icon: 'fa-solid fa-shoe-prints'
  },
  {
    slug: 'sportswear',
    name: 'Sportswear',
    image: 'assets/images/categories/sportswear.jpg',
    tagline: 'Moisture-wicking jerseys, shorts, and track layers.',
    icon: 'fa-solid fa-shirt'
  },
  {
    slug: 'sports-bags',
    name: 'Sports Bags',
    image: 'assets/images/categories/sports-bags.jpg',
    tagline: 'Ventilated gym duffels, kit bags, and backpacks.',
    icon: 'fa-solid fa-bag-shopping'
  },
  {
    slug: 'protective-gear',
    name: 'Protective Gear',
    image: 'assets/images/categories/protective-gear.jpg',
    tagline: 'Helmets, gloves, shin guards, and joint braces.',
    icon: 'fa-solid fa-shield-halved'
  }
];

window.SZ_BRANDS = [
  { name: 'AeroStrike', specialty: 'Cricket & Rackets' },
  { name: 'ApexStride', specialty: 'Running Footwear' },
  { name: 'IronCore', specialty: 'Gym & Strength' },
  { name: 'PulsePitch', specialty: 'Football & Court' },
  { name: 'VoltGear', specialty: 'Sportswear & Bags' },
  { name: 'ShieldPro', specialty: 'Protective Safety' }
];

window.SZ_COUPONS = {
  PLAY10: { type: 'percent', value: 10, minSubtotal: 1000, label: '10% off on orders ₹1,000+' },
  FIT15: { type: 'percent', value: 15, minSubtotal: 3000, label: '15% off on orders ₹3,000+' },
  WELCOME200: { type: 'flat', value: 200, minSubtotal: 1200, label: '₹200 flat off on orders ₹1,200+' },
  PRO20: { type: 'percent', value: 20, minSubtotal: 6000, label: '20% off on orders ₹6,000+' }
};

window.SZ_COLOR_MAP = {
  'Midnight Black': '#101820',
  'Electric Lime': '#A3FF12',
  'Sport Orange': '#FF6B35',
  'Classic White': '#F8FAFC',
  'Steel Grey': '#64748B',
  'Crimson Red': '#B91C1C',
  'Royal Blue': '#1D4ED8',
  'Natural Willow': '#C9A474'
};

window.SZ_PRODUCTS = [
  {
    id: 1,
    sku: 'SZ-CRK-001',
    name: 'AeroStrike Grade-A English Willow Cricket Bat',
    brand: 'AeroStrike',
    category: 'Cricket',
    categorySlug: 'cricket',
    originalPrice: 8999,
    price: 6499,
    rating: 4.8,
    reviewCount: 142,
    stock: 14,
    stockStatus: 'In Stock',
    badge: 'Best Seller',
    trending: true,
    bestSeller: true,
    newArrival: false,
    popularity: 98,
    dateAdded: '2026-10-12',
    sizes: ['SH', 'LH', 'Size 6'],
    colors: ['Natural Willow', 'Midnight Black', 'Electric Lime'],
    images: [
      'assets/images/products/cricket-bat-willow.jpg',
      'assets/images/products/cricket-kit.jpg',
      'assets/images/products/cricket-bat-kashmir.jpg'
    ],
    shortDescription: 'Hand-pressed English willow blade with balanced pickup, thick 38mm edges, and anti-slip octopus grip.',
    description: 'Engineered for club and competitive leather-ball batters, the AeroStrike Grade-A English Willow Cricket Bat delivers a generous sweet spot right across the mid-to-low hitting zone. Its full Singapore cane handle dampens sting on fast deliveries while keeping swing weight responsive for cover drives and late cuts.',
    specifications: {
      'Blade Material': 'Seasoned Grade-A English Willow',
      'Weight Range': '1160g – 1220g (Short Handle)',
      'Edge Thickness': '38 mm – 40 mm',
      'Handle Type': '12-Piece Singapore Cane',
      'Sweet Spot': 'Mid-to-Low Profile',
      'Grip': 'Textured Rubber Hex Grip'
    },
    faqs: [
      { q: 'Does this bat come pre-knocked?', a: 'It is machine-pressed at the factory; we still recommend 45–60 minutes of light mallet knocking around the toe and edges before match use.' },
      { q: 'Is Short Handle (SH) right for adults?', a: 'Yes, SH suits most players between 5\'4" and 6\'1". Players taller than 6\'1" generally prefer Long Handle (LH).' }
    ],
    reviews: [
      { author: 'Rohan Kulkarni', rating: 5, date: '2026-11-18', comment: 'Super clean straight grains and remarkably light pickup for a 1190g bat.' },
      { author: 'Karan Mehta', rating: 4, date: '2026-10-29', comment: 'Great ping out of the cover after two quick net sessions.' }
    ]
  },
  {
    id: 2,
    sku: 'SZ-CRK-002',
    name: 'AeroStrike Pro Kashmir Willow Match Bat',
    brand: 'AeroStrike',
    category: 'Cricket',
    categorySlug: 'cricket',
    originalPrice: 3299,
    price: 2299,
    rating: 4.5,
    reviewCount: 89,
    stock: 22,
    stockStatus: 'In Stock',
    badge: 'Trending',
    trending: true,
    bestSeller: false,
    newArrival: true,
    popularity: 84,
    dateAdded: '2026-11-28',
    sizes: ['SH', 'Size 6', 'Size 5'],
    colors: ['Natural Willow', 'Sport Orange'],
    images: [
      'assets/images/products/cricket-bat-kashmir.jpg',
      'assets/images/products/cricket-kit.jpg'
    ],
    shortDescription: 'Durable Kashmir willow starter bat ideal for academy practice, leather balls, and weekend turf games.',
    description: 'Built for aspiring cricketers learning timing and shot selection, the AeroStrike Pro Kashmir Willow Match Bat pairs a wide face with reinforced toe guard protection against moisture and yorkers.',
    specifications: {
      'Blade Material': 'Air-Dried Kashmir Willow',
      'Weight Range': '1120g – 1180g',
      'Edge Thickness': '35 mm',
      'Toe Guard': 'Included Factory Rubber Guard',
      'Skill Level': 'Beginner to Intermediate'
    },
    faqs: [
      { q: 'Can beginners use this with both tennis and leather balls?', a: 'Yes, it works smoothly with hard tennis balls and standard leather balls once properly knocked in.' }
    ],
    reviews: [
      { author: 'Aditya Verma', rating: 5, date: '2026-12-01', comment: 'Bought for my brother’s academy practice. Solid balance and great price.' }
    ]
  },
  {
    id: 3,
    sku: 'SZ-CRK-003',
    name: 'AeroStrike Impact Leather Batting Gloves',
    brand: 'ShieldPro',
    category: 'Cricket',
    categorySlug: 'cricket',
    originalPrice: 2199,
    price: 1599,
    rating: 4.6,
    reviewCount: 64,
    stock: 6,
    stockStatus: 'Low Stock',
    badge: 'Special Offer',
    trending: false,
    bestSeller: true,
    newArrival: false,
    popularity: 79,
    dateAdded: '2026-09-14',
    sizes: ['Youth', 'M', 'L'],
    colors: ['Classic White', 'Midnight Black'],
    images: [
      'assets/images/products/cricket-gloves.jpg',
      'assets/images/products/cricket-kit.jpg'
    ],
    shortDescription: 'High-density split-finger foam protection with breathable sheep leather palm and airflow gussets.',
    description: 'Protect every finger against quick bowling without losing bat feel. These batting gloves combine dual-density EVA impact blocks, flexible articulated thumbs, and moisture-wicking cotton lining.',
    specifications: {
      'Palm Material': 'Premium Soft Leather',
      'Padding': 'High-Density Dual-Layer Foam',
      'Ventilation': 'Side Mesh Gussets',
      'Closure': 'Wide Hook-and-Loop Wrist Strap'
    },
    faqs: [
      { q: 'Are these sold as a pair?', a: 'Yes, every box contains one left-hand and one right-hand batting glove.' }
    ],
    reviews: [
      { author: 'Vikram Singh', rating: 5, date: '2026-11-05', comment: 'Grip feels tackier even in humid evening sessions.' }
    ]
  },
  {
    id: 4,
    sku: 'SZ-FTB-001',
    name: 'PulsePitch Thermo Match Football (Size 5)',
    brand: 'PulsePitch',
    category: 'Football',
    categorySlug: 'football',
    originalPrice: 2499,
    price: 1799,
    rating: 4.7,
    reviewCount: 118,
    stock: 30,
    stockStatus: 'In Stock',
    badge: 'Best Seller',
    trending: true,
    bestSeller: true,
    newArrival: false,
    popularity: 95,
    dateAdded: '2026-10-20',
    sizes: ['Size 4', 'Size 5'],
    colors: ['Classic White', 'Midnight Black', 'Electric Lime'],
    images: [
      'assets/images/products/football-match.jpg',
      'assets/images/products/football-training.jpg'
    ],
    shortDescription: 'Thermally bonded PU outer shell for low water absorption, true flight stability, and soft first touch.',
    description: 'Designed for grass and modern artificial turf, the PulsePitch Thermo Match Football eliminates stitched seams for minimal drag and consistent bounce even after wet-weather training.',
    specifications: {
      'Size': 'Size 5 (Official Match Circumference 68–70 cm)',
      'Panel Construction': 'Thermally Bonded Seamless PU',
      'Bladder': 'Butyl Air-Lock Bladder',
      'Surface': 'Natural Grass & Turf'
    },
    faqs: [
      { q: 'Is the football shipped inflated?', a: 'It ships slightly deflated to protect the bladder in transit; standard pump inflation to 8.5–10 PSI is recommended.' }
    ],
    reviews: [
      { author: 'Siddharth Nair', rating: 5, date: '2026-11-22', comment: 'Flight feels super true on long diagonal switches. Holds air really well.' }
    ]
  },
  {
    id: 5,
    sku: 'SZ-FTB-002',
    name: 'PulsePitch Strike Velocity FG Football Boots',
    brand: 'PulsePitch',
    category: 'Football',
    categorySlug: 'football',
    originalPrice: 5499,
    price: 3899,
    rating: 4.8,
    reviewCount: 93,
    stock: 11,
    stockStatus: 'In Stock',
    badge: 'Trending',
    trending: true,
    bestSeller: false,
    newArrival: true,
    popularity: 91,
    dateAdded: '2026-12-03',
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
    colors: ['Midnight Black', 'Sport Orange', 'Electric Lime'],
    images: [
      'assets/images/products/football-boots.jpg',
      'assets/images/products/football-match.jpg'
    ],
    shortDescription: 'Lightweight textured synthetic upper with conical-bladed traction studs for explosive directional cuts.',
    description: 'Take command of tight spaces with a snug sock-collar fit and grippy micro-textured strike zone. Built for firm natural grass and dry turf pitches where acceleration decides the duel.',
    specifications: {
      'Upper': 'Engineered Micro-Textured Synthetic',
      'Stud Type': 'Firm Ground (FG) TPU Plate',
      'Weight': '218g (UK 8 Single Shoe)',
      'Fit': 'Athletic Snug Fit'
    },
    faqs: [
      { q: 'Should I size up for thick football socks?', a: 'If you wear thick grip socks or have wide feet, choosing half to one UK size larger provides extra toe comfort.' }
    ],
    reviews: [
      { author: 'Arjun Menon', rating: 5, date: '2026-12-10', comment: 'Zero heel slip right from the first match and killer traction.' }
    ]
  },
  {
    id: 6,
    sku: 'SZ-FTB-003',
    name: 'PulsePitch All-Weather Training Football',
    brand: 'PulsePitch',
    category: 'Football',
    categorySlug: 'football',
    originalPrice: 1299,
    price: 899,
    rating: 4.4,
    reviewCount: 74,
    stock: 40,
    stockStatus: 'In Stock',
    badge: 'Special Offer',
    trending: false,
    bestSeller: false,
    newArrival: false,
    popularity: 73,
    dateAdded: '2026-08-19',
    sizes: ['Size 4', 'Size 5'],
    colors: ['Midnight Black', 'Sport Orange'],
    images: [
      'assets/images/products/football-training.jpg',
      'assets/images/products/football-match.jpg'
    ],
    shortDescription: 'Abrasion-resistant machine-stitched TPU ball built for concrete, dusty grounds, and daily drills.',
    description: 'Made to survive daily shooting reps and rough school pitches, this training ball uses reinforced nylon windings for shape retention season after season.',
    specifications: {
      'Cover': 'Textured Abrasion-Resistant TPU',
      'Stitching': 'High-Tension Machine Stitched',
      'Recommended Use': 'Hard Ground, Turf, Daily Drills'
    },
    faqs: [
      { q: 'What size should players under 12 pick?', a: 'Size 4 is lighter and smaller, ideal for youth players aged 8–12.' }
    ],
    reviews: [
      { author: 'Deepak Joshi', rating: 4, date: '2026-10-08', comment: 'Handles rough asphalt ground surprisingly well.' }
    ]
  },
  {
    id: 7,
    sku: 'SZ-BSK-001',
    name: 'PulsePitch Hardwood Grip Composite Basketball',
    brand: 'PulsePitch',
    category: 'Basketball',
    categorySlug: 'basketball',
    originalPrice: 2399,
    price: 1699,
    rating: 4.7,
    reviewCount: 81,
    stock: 19,
    stockStatus: 'In Stock',
    badge: 'Best Seller',
    trending: true,
    bestSeller: true,
    newArrival: false,
    popularity: 88,
    dateAdded: '2026-10-01',
    sizes: ['Size 6', 'Size 7'],
    colors: ['Sport Orange', 'Midnight Black'],
    images: [
      'assets/images/products/basketball-pro.jpg'
    ],
    shortDescription: 'Deep-channel pebble composite leather engineered for sharp crossovers indoors and outdoors.',
    description: 'Balanced bounce response meets moisture-dispersing pebble channels so your shot pocket stays consistent through every quarter. Official Size 7 for men and Size 6 for women and youth leagues.',
    specifications: {
      'Material': 'Microfiber Composite Leather',
      'Size': 'Size 7 (Official) / Size 6',
      'Channels': 'Deep Wide-Groove Grip',
      'Use': 'Indoor & Outdoor Courts'
    },
    faqs: [
      { q: 'Which basketball size is standard for men?', a: 'Size 7 (29.5" circumference) is the standard men’s regulation basketball. Size 6 is standard for women’s and junior play.' }
    ],
    reviews: [
      { author: 'Kabir Rao', rating: 5, date: '2026-11-12', comment: 'Deep channels make ball handling feel crisp even on outdoor courts.' }
    ]
  },
  {
    id: 8,
    sku: 'SZ-BDM-001',
    name: 'AeroStrike CarbonX 85G Badminton Racket',
    brand: 'AeroStrike',
    category: 'Badminton',
    categorySlug: 'badminton',
    originalPrice: 4499,
    price: 2999,
    rating: 4.9,
    reviewCount: 156,
    stock: 16,
    stockStatus: 'In Stock',
    badge: 'Best Seller',
    trending: true,
    bestSeller: true,
    newArrival: false,
    popularity: 97,
    dateAdded: '2026-11-04',
    sizes: ['3U-G4', '4U-G5'],
    colors: ['Midnight Black', 'Electric Lime', 'Sport Orange'],
    images: [
      'assets/images/products/badminton-racket.jpg',
      'assets/images/products/racket-pro.jpg'
    ],
    shortDescription: 'Full high-modulus graphite frame weighing just 85g for lightning net exchanges and steep smashes.',
    description: 'AeroStrike CarbonX combines an aerodynamic box-aero frame with a stiff medium-flex shaft, supporting string tensions up to 30 lbs for club players advancing toward tournament precision.',
    specifications: {
      'Frame Material': 'Full High-Modulus Carbon Graphite',
      'Weight': '85g (4U) Unstrung',
      'Max Tension': '30 lbs',
      'Balance Point': '295 mm (Even-to-Head Heavy)',
      'Cover': 'Full-Length Padded Cover Included'
    },
    faqs: [
      { q: 'Does the racket arrive pre-strung?', a: 'Yes, factory strung at 24 lbs—ideal tension for most intermediate and club players.' }
    ],
    reviews: [
      { author: 'Meera Iyer', rating: 5, date: '2026-11-29', comment: 'Effortless clears and surprisingly quick defensive drives at the net.' }
    ]
  },
  {
    id: 9,
    sku: 'SZ-BDM-002',
    name: 'AeroStrike Tour Pro Court Racket',
    brand: 'AeroStrike',
    category: 'Badminton',
    categorySlug: 'badminton',
    originalPrice: 3699,
    price: 2699,
    rating: 4.6,
    reviewCount: 52,
    stock: 9,
    stockStatus: 'In Stock',
    badge: 'New Arrival',
    trending: false,
    bestSeller: false,
    newArrival: true,
    popularity: 77,
    dateAdded: '2026-12-08',
    sizes: ['3U-G4', '4U-G5'],
    colors: ['Classic White', 'Royal Blue'],
    images: [
      'assets/images/products/racket-pro.jpg',
      'assets/images/products/badminton-racket.jpg'
    ],
    shortDescription: 'Forgiving isometric sweet spot racket crafted for all-around doubles control and rally stamina.',
    description: 'Balanced stability meets reduced arm fatigue. Great for intermediate players who split time between doubles drives and baseline rallies.',
    specifications: {
      'Material': 'Graphite Composite',
      'Head Shape': 'Isometric Wide Sweet Spot',
      'Max Tension': '28 lbs',
      'Grip Size': 'G5 Cushioned PU'
    },
    faqs: [
      { q: 'Is this good for doubles beginners?', a: 'Yes, the forgiving isometric head reduces off-center mishits during fast flat exchanges.' }
    ],
    reviews: [
      { author: 'Neha Kapoor', rating: 5, date: '2026-12-14', comment: 'Lightweight and zero wrist vibration during hour-long games.' }
    ]
  },
  {
    id: 10,
    sku: 'SZ-GYM-001',
    name: 'IronCore Rubber Hex Dumbbell Pair (2 × 10 kg)',
    brand: 'IronCore',
    category: 'Gym Equipment',
    categorySlug: 'gym-equipment',
    originalPrice: 4999,
    price: 3699,
    rating: 4.9,
    reviewCount: 204,
    stock: 18,
    stockStatus: 'In Stock',
    badge: 'Best Seller',
    trending: true,
    bestSeller: true,
    newArrival: false,
    popularity: 96,
    dateAdded: '2026-09-25',
    sizes: ['5 kg', '7.5 kg', '10 kg', '15 kg'],
    colors: ['Midnight Black', 'Steel Grey'],
    images: [
      'assets/images/products/dumbbell-set.jpg',
      'assets/images/products/fitness-kit.jpg'
    ],
    shortDescription: 'Anti-roll hexagonal rubber heads protecting floors, paired with ergonomic knurled chrome handles.',
    description: 'The cornerstone of any serious home gym. Solid cast-iron cores encased in low-odor virgin rubber keep workouts quiet and durable for pressing, rowing, lunges, and floor presses.',
    specifications: {
      'Core': 'Solid Cast Iron',
      'Coating': 'Shock-Absorbing Hex Rubber',
      'Handle': 'Contoured Knurled Steel',
      'Included': 'Pair (2 Dumbbells)'
    },
    faqs: [
      { q: 'Which dumbbell weight should home-gym beginners start with?', a: 'Most beginners start with 5 kg to 7.5 kg pairs for upper-body exercises and 10 kg+ for squats, rows, and deadlifts.' }
    ],
    reviews: [
      { author: 'Gaurav Sharma', rating: 5, date: '2026-12-03', comment: 'Zero rubber smell, rock-solid knurling, and doesn’t roll on hardwood.' }
    ]
  },
  {
    id: 11,
    sku: 'SZ-GYM-002',
    name: 'IronCore Home Strength Starter Bundle',
    brand: 'IronCore',
    category: 'Gym Equipment',
    categorySlug: 'gym-equipment',
    originalPrice: 6499,
    price: 4799,
    rating: 4.7,
    reviewCount: 67,
    stock: 5,
    stockStatus: 'Low Stock',
    badge: 'Special Offer',
    trending: false,
    bestSeller: false,
    newArrival: true,
    popularity: 82,
    dateAdded: '2026-12-01',
    sizes: ['Standard Kit'],
    colors: ['Midnight Black', 'Electric Lime'],
    images: [
      'assets/images/products/fitness-kit.jpg',
      'assets/images/products/dumbbell-set.jpg',
      'assets/images/products/resistance-bands.jpg'
    ],
    shortDescription: 'Complete apartment workout kit with resistance bands, speed rope, foam roller, and training gloves.',
    description: 'Build full-body conditioning without bulky racks. Combine mobility rolling, warm-up bands, HIIT jump rope intervals, and padded lifting gloves in one portable kit.',
    specifications: {
      'Kit Contents': '5 Bands, Speed Rope, Foam Roller, Gloves',
      'Storage': 'Drawstring Mesh Travel Bag',
      'Recommended Space': '2m × 2m Workout Area'
    },
    faqs: [
      { q: 'Can this kit replace basic gym warm-ups and mobility?', a: 'Yes, it covers activation, progressive resistance, cardio conditioning, and post-session myofascial release.' }
    ],
    reviews: [
      { author: 'Pooja Deshmukh', rating: 5, date: '2026-12-11', comment: 'Everything matches quality-wise and takes barely any closet space.' }
    ]
  },
  {
    id: 12,
    sku: 'SZ-FIT-001',
    name: 'IronCore Pro Fabric Resistance Bands Set (5 Levels)',
    brand: 'IronCore',
    category: 'Fitness Accessories',
    categorySlug: 'fitness-accessories',
    originalPrice: 1699,
    price: 999,
    rating: 4.8,
    reviewCount: 231,
    stock: 48,
    stockStatus: 'In Stock',
    badge: 'Trending',
    trending: true,
    bestSeller: true,
    newArrival: false,
    popularity: 94,
    dateAdded: '2026-10-15',
    sizes: ['Standard Set'],
    colors: ['Electric Lime', 'Sport Orange', 'Midnight Black'],
    images: [
      'assets/images/products/resistance-bands.jpg',
      'assets/images/products/fitness-kit.jpg'
    ],
    shortDescription: 'Non-slip woven latex resistance loops from Extra Light to X-Heavy for glutes, shoulders, and rehab.',
    description: 'Say goodbye to pinching or rolling rubber strips. Our soft cotton-poly weave grips securely during squats, lateral walks, shoulder dislocates, and mobility warm-ups.',
    specifications: {
      'Resistance Levels': '5 Color-Coded Tension Tiers',
      'Material': 'Woven Cotton-Poly + Natural Latex Grip',
      'Width': '8 cm Non-Roll Design',
      'Includes': 'Carry Pouch & Exercise Guide'
    },
    faqs: [
      { q: 'Do these bands roll up during squats?', a: 'No, the woven inner grip strips keep them flat against fabric or skin throughout leg workouts.' }
    ],
    reviews: [
      { author: 'Ananya Bose', rating: 5, date: '2026-11-30', comment: 'Much sturdier than cheap rubber bands. Love the extra-heavy one for hip thrusts.' }
    ]
  },
  {
    id: 13,
    sku: 'SZ-FIT-002',
    name: 'IronCore Mobility Recovery Roller & Gloves Pack',
    brand: 'IronCore',
    category: 'Fitness Accessories',
    categorySlug: 'fitness-accessories',
    originalPrice: 2199,
    price: 1499,
    rating: 4.6,
    reviewCount: 45,
    stock: 20,
    stockStatus: 'In Stock',
    badge: 'New Arrival',
    trending: false,
    bestSeller: false,
    newArrival: true,
    popularity: 76,
    dateAdded: '2026-12-06',
    sizes: ['M', 'L'],
    colors: ['Midnight Black', 'Steel Grey'],
    images: [
      'assets/images/products/fitness-kit.jpg',
      'assets/images/products/resistance-bands.jpg'
    ],
    shortDescription: 'High-density grid foam roller paired with breathable palm-padded workout gloves and jump rope.',
    description: 'Recover faster between heavy strength blocks. Target tight IT bands, lats, and calves while keeping calluses at bay on pull-up bars and dumbbells.',
    specifications: {
      'Roller Density': 'EVA Dual-Zone Grid Core',
      'Roller Length': '33 cm Compact Travel Size',
      'Gloves': 'Silicone Palm Grip + Wrist Wrap'
    },
    faqs: [
      { q: 'Is the foam roller suitable for beginners?', a: 'Yes, the medium-firm density releases muscle tension without being overly aggressive.' }
    ],
    reviews: [
      { author: 'Tanvi Patel', rating: 5, date: '2026-12-12', comment: 'Roller firmness is spot-on after long Sunday runs.' }
    ]
  },
  {
    id: 14,
    sku: 'SZ-RUN-001',
    name: 'ApexStride AeroPulse Carbon Running Shoes',
    brand: 'ApexStride',
    category: 'Running Shoes',
    categorySlug: 'running-shoes',
    originalPrice: 7999,
    price: 5499,
    rating: 4.9,
    reviewCount: 187,
    stock: 15,
    stockStatus: 'In Stock',
    badge: 'Trending',
    trending: true,
    bestSeller: true,
    newArrival: true,
    popularity: 99,
    dateAdded: '2026-12-05',
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    colors: ['Midnight Black', 'Electric Lime', 'Sport Orange'],
    images: [
      'assets/images/products/running-shoes-aero.jpg',
      'assets/images/products/running-shoes-trail.jpg'
    ],
    shortDescription: 'Dual-density responsive foam midsole with breathable engineered mesh for 5K speedwork to marathons.',
    description: 'Built for smooth heel-to-toe energy return, AeroPulse cushions repetitive road impact while keeping total weight remarkably light. Reflective heel tabs boost visibility during dawn and dusk runs.',
    specifications: {
      'Heel-to-Toe Drop': '8 mm',
      'Midsole': 'Responsive Dual-Density EVA/PEBA Blend',
      'Upper': 'Engineered Jacquard Breathable Mesh',
      'Weight': '248g (UK 8 Single Shoe)',
      'Pronation': 'Neutral Runner'
    },
    faqs: [
      { q: 'How many kilometers do these running shoes typically last?', a: 'With regular road rotation, expect roughly 550–700 km of responsive cushioning before replacement.' },
      { q: 'Are they true to UK size?', a: 'Yes, they run true to size with a thumb-width toe allowance for foot swelling on longer runs.' }
    ],
    reviews: [
      { author: 'Pranav Gokhale', rating: 5, date: '2026-12-15', comment: 'Shaved 2 minutes off my 10K PB and legs felt noticeably fresher.' },
      { author: 'Shreya Rao', rating: 5, date: '2026-12-09', comment: 'Unreal colorway and super airy mesh in warm morning weather.' }
    ]
  },
  {
    id: 15,
    sku: 'SZ-RUN-002',
    name: 'ApexStride TerraGrip Endurance Running Shoes',
    brand: 'ApexStride',
    category: 'Running Shoes',
    categorySlug: 'running-shoes',
    originalPrice: 5999,
    price: 4299,
    rating: 4.6,
    reviewCount: 79,
    stock: 12,
    stockStatus: 'In Stock',
    badge: 'Special Offer',
    trending: false,
    bestSeller: false,
    newArrival: false,
    popularity: 83,
    dateAdded: '2026-09-18',
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
    colors: ['Steel Grey', 'Midnight Black', 'Sport Orange'],
    images: [
      'assets/images/products/running-shoes-trail.jpg',
      'assets/images/products/running-shoes-aero.jpg'
    ],
    shortDescription: 'Multi-directional rubber outsole lugs and reinforced toe bumper for wet pavement, parks, and trails.',
    description: 'Move confidently between tarmac, gravel park loops, and rugged trails. TerraGrip delivers lateral ankle stability plus water-resistant mudguard overlays.',
    specifications: {
      'Outsole': '4 mm Multi-Surface Carbon Rubber Lugs',
      'Drop': '9 mm',
      'Upper': 'Ripstop Mesh with Toe Bumper',
      'Best For': 'Daily Jogging, Gravel & Light Trails'
    },
    faqs: [
      { q: 'Can I wear these for everyday gym workouts too?', a: 'Yes, they handle treadmill runs, walking, and light cross-training smoothly.' }
    ],
    reviews: [
      { author: 'Manish Tiwari', rating: 4, date: '2026-11-02', comment: 'Solid grip on damp park trails and comfortable arch support.' }
    ]
  },
  {
    id: 16,
    sku: 'SZ-SWR-001',
    name: 'VoltGear DryCore Performance Training Kit',
    brand: 'VoltGear',
    category: 'Sportswear',
    categorySlug: 'sportswear',
    originalPrice: 2799,
    price: 1899,
    rating: 4.7,
    reviewCount: 109,
    stock: 28,
    stockStatus: 'In Stock',
    badge: 'New Arrival',
    trending: true,
    bestSeller: false,
    newArrival: true,
    popularity: 87,
    dateAdded: '2026-12-02',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Midnight Black', 'Electric Lime', 'Steel Grey'],
    images: [
      'assets/images/products/sportswear-set.jpg',
      'assets/images/products/sportswear-training.jpg'
    ],
    shortDescription: '4-way stretch sweat-wicking athletic jersey and zipped training shorts designed for intense heat.',
    description: 'Stay cool during high-output circuits. Flatlock chafe-free stitching and laser-cut ventilation panels regulate body temperature without clinging.',
    specifications: {
      'Fabric': '88% Recycled Polyester / 12% Elastane',
      'Fit': 'Athletic Tapered',
      'Technology': 'Quick-Dry Anti-Odor Finish',
      'Pockets': '2 Hidden Zip Pockets on Shorts'
    },
    faqs: [
      { q: 'Does the fabric shrink after machine washing?', a: 'No, wash cold on a gentle cycle and air dry to retain elasticity and sweat-wicking treatment.' }
    ],
    reviews: [
      { author: 'Nikhil Chatterjee', rating: 5, date: '2026-12-10', comment: 'Finally shorts whose zip pockets actually hold a phone securely while running.' }
    ]
  },
  {
    id: 17,
    sku: 'SZ-SWR-002',
    name: 'VoltGear AeroShell Athletic Training Layer',
    brand: 'VoltGear',
    category: 'Sportswear',
    categorySlug: 'sportswear',
    originalPrice: 3499,
    price: 2499,
    rating: 4.5,
    reviewCount: 61,
    stock: 17,
    stockStatus: 'In Stock',
    badge: 'Special Offer',
    trending: false,
    bestSeller: false,
    newArrival: false,
    popularity: 75,
    dateAdded: '2026-10-09',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Midnight Black', 'Sport Orange', 'Royal Blue'],
    images: [
      'assets/images/products/sportswear-training.jpg',
      'assets/images/products/sportswear-set.jpg'
    ],
    shortDescription: 'Wind-blocking lightweight warm-up layer with thumbholes and reflective athletic seam detailing.',
    description: 'Layer up effortlessly for crisp 6 AM runs or stadium warm-ups. Packs down small into any gym duffel when temperatures climb.',
    specifications: {
      'Material': 'Breathable Wind-Resistant Micro-Ripstop',
      'Features': 'Thumbholes, Zip Chin Guard, Reflective Strips',
      'Care': 'Machine Wash Cold'
    },
    faqs: [
      { q: 'Is it suitable for light drizzle?', a: 'Yes, it has a water-repellent outer finish suitable for misty mornings and brief drizzle.' }
    ],
    reviews: [
      { author: 'Ritika Sen', rating: 5, date: '2026-11-19', comment: 'Lightweight, blocks early morning wind cleanly, looks sharp.' }
    ]
  },
  {
    id: 18,
    sku: 'SZ-BAG-001',
    name: 'VoltGear 45L Venture Gym & Sports Duffel Bag',
    brand: 'VoltGear',
    category: 'Sports Bags',
    categorySlug: 'sports-bags',
    originalPrice: 2999,
    price: 1999,
    rating: 4.8,
    reviewCount: 134,
    stock: 23,
    stockStatus: 'In Stock',
    badge: 'Best Seller',
    trending: false,
    bestSeller: true,
    newArrival: false,
    popularity: 92,
    dateAdded: '2026-10-22',
    sizes: ['45L'],
    colors: ['Midnight Black', 'Steel Grey', 'Electric Lime'],
    images: [
      'assets/images/products/duffel-bag.jpg'
    ],
    shortDescription: 'Water-resistant 45L sports duffel with separate ventilated shoe tunnel, wet pocket, and padded strap.',
    description: 'Keep sweaty gear, spare shoes, and clean clothes smartly separated. Reinforced tarpaulin base stands upright on wet locker room floors.',
    specifications: {
      'Capacity': '45 Liters',
      'Material': '900D Water-Resistant Coated Polyester',
      'Compartments': 'Main Bay, Ventilated Shoe Tunnel, Wet Zip Pocket, Bottle Sleeve',
      'Dimensions': '58 × 28 × 28 cm'
    },
    faqs: [
      { q: 'Will a UK 10 pair of running shoes fit in the shoe compartment?', a: 'Yes, the ventilated tunnel comfortably holds shoes up to UK 12.' }
    ],
    reviews: [
      { author: 'Harshvardhan Gill', rating: 5, date: '2026-11-27', comment: 'Love the waterproof bottom and sturdy zippers—fits towel, shoes, belt, and shaker easily.' }
    ]
  },
  {
    id: 19,
    sku: 'SZ-PRO-001',
    name: 'ShieldPro AeroGuard Multi-Sport Safety Helmet',
    brand: 'ShieldPro',
    category: 'Protective Gear',
    categorySlug: 'protective-gear',
    originalPrice: 3199,
    price: 2199,
    rating: 4.7,
    reviewCount: 72,
    stock: 13,
    stockStatus: 'In Stock',
    badge: 'New Arrival',
    trending: false,
    bestSeller: false,
    newArrival: true,
    popularity: 85,
    dateAdded: '2026-11-24',
    sizes: ['M (54-58cm)', 'L (58-62cm)'],
    colors: ['Midnight Black', 'Sport Orange', 'Classic White'],
    images: [
      'assets/images/products/protective-helmet.jpg'
    ],
    shortDescription: 'In-mold polycarbonate outer shell with high-density EPS core and 18 cooling vents for outdoor endurance.',
    description: 'Engineered for cyclists, commuters, and outdoor speed athletes, ShieldPro AeroGuard combines dial-fit micro-adjustment with washable moisture pads for dependable comfort.',
    specifications: {
      'Shell': 'In-Mold Polycarbonate + EPS Impact Liner',
      'Ventilation': '18 Wind-Tunnel Air Channels',
      'Retention': '360° Micro-Dial Fit System',
      'Weight': '245g (Size M)'
    },
    faqs: [
      { q: 'How do I measure the right helmet size?', a: 'Wrap a flexible tape about 2 cm above your eyebrows around the widest part of your head to match centimeter sizing.' }
    ],
    reviews: [
      { author: 'Devika Nair', rating: 5, date: '2026-12-08', comment: 'Noticeably breezy during morning rides and easy one-hand dial tighten.' }
    ]
  },
  {
    id: 20,
    sku: 'SZ-PRO-002',
    name: 'ShieldPro Dual-Guard Impact Gloves & Wrist Support',
    brand: 'ShieldPro',
    category: 'Protective Gear',
    categorySlug: 'protective-gear',
    originalPrice: 1899,
    price: 1299,
    rating: 4.5,
    reviewCount: 58,
    stock: 4,
    stockStatus: 'Low Stock',
    badge: 'Special Offer',
    trending: false,
    bestSeller: false,
    newArrival: false,
    popularity: 74,
    dateAdded: '2026-09-09',
    sizes: ['M', 'L', 'XL'],
    colors: ['Midnight Black', 'Classic White'],
    images: [
      'assets/images/products/cricket-gloves.jpg',
      'assets/images/products/protective-helmet.jpg'
    ],
    shortDescription: 'Multi-layered padded protective gloves with reinforced knuckle zones and stabilizing wrist lock.',
    description: 'Designed for high-impact ball sports and heavy conditioning sessions where grip security and knuckle shielding matter most.',
    specifications: {
      'Protection': 'Multi-Segment Shock Foam + Reinforced Knuckles',
      'Closure': 'Elasticated Wrap-Around Wrist Stabilizer',
      'Lining': 'Sweat-Wicking Soft Terry Interior'
    },
    faqs: [
      { q: 'How do I care for protective sports gloves?', a: 'Air dry thoroughly after each session out of direct sunlight; gently wipe outer leather with a damp cloth.' }
    ],
    reviews: [
      { author: 'Saurabh Mishra', rating: 4, date: '2026-10-16', comment: 'Very supportive wrist straps and snug padding.' }
    ]
  }
];

window.SZ_FORMAT_INR = function (amount) {
  return '₹' + Number(amount || 0).toLocaleString('en-IN');
};

window.SZ_GET_DISCOUNT = function (product) {
  if (!product || !product.originalPrice || product.originalPrice <= product.price) return 0;
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
};
