const bcrypt = require('bcryptjs');
const { db, initSchema } = require('./db');

const CATEGORIES = [
  { name: 'Medicines', slug: 'medicines', icon: 'Pill', description: 'Everyday OTC essentials and prescription-verified formulations.', sort_order: 1 },
  { name: 'Personal Care', slug: 'personal-care', icon: 'Sparkles', description: 'Daily hygiene, body care, and intimate wellness essentials.', sort_order: 2 },
  { name: 'Skin Care', slug: 'skin-care', icon: 'Droplets', description: 'Dermatologist-tested cleansers, sunscreens, and barrier creams.', sort_order: 3 },
  { name: 'Hair Care', slug: 'hair-care', icon: 'Wind', description: 'Nourishing shampoos, scalp serums, and hair strengthening care.', sort_order: 4 },
  { name: 'Baby Care', slug: 'baby-care', icon: 'Baby', description: 'Gentle, pediatrician-tested skincare and feeding care for infants.', sort_order: 5 },
  { name: 'Nutrition', slug: 'nutrition', icon: 'Apple', description: 'Balanced protein blends, hydration mixes, and nutritional drinks.', sort_order: 6 },
  { name: 'Vitamins & Supplements', slug: 'vitamins-supplements', icon: 'Sun', description: 'Daily multivitamins, vitamin D3, C, zinc, and omega-3 support.', sort_order: 7 },
  { name: 'Oral Care', slug: 'oral-care', icon: 'Smile', description: 'Fluoride toothpastes, mouthwashes, and sensitivity relief care.', sort_order: 8 },
  { name: 'Health Devices', slug: 'health-devices', icon: 'Activity', description: 'Digital thermometers, BP monitors, oximeters, and nebulizers.', sort_order: 9 },
  { name: 'First Aid', slug: 'first-aid', icon: 'Cross', description: 'Antiseptic solutions, sterile bandages, and emergency kits.', sort_order: 10 },
  { name: 'Elderly Care', slug: 'elderly-care', icon: 'HeartHandshake', description: 'Mobility aids, adult hygiene, and senior daily comfort essentials.', sort_order: 11 },
  { name: 'Diabetes Care', slug: 'diabetes-care', icon: 'Gauge', description: 'Glucometers, test strips, lancets, and sugar-free nutrition.', sort_order: 12 },
  { name: 'Home Healthcare', slug: 'home-healthcare', icon: 'Home', description: 'Heating pads, vaporizers, posture supports, and home care tools.', sort_order: 13 },
  { name: 'Wellness Products', slug: 'wellness-products', icon: 'Leaf', description: 'Herbal teas, sleep support, and holistic everyday wellness.', sort_order: 14 },
];

const PRODUCTS = [
  // Medicines (6)
  {
    name: 'Dolo-650 Paracetamol Tablet (Strip of 15)',
    slug: 'dolo-650-paracetamol-15',
    brand: 'Micro Labs',
    category_slug: 'medicines',
    health_condition: 'Pain Relief',
    product_type: 'OTC',
    short_description: 'Commonly used analgesic and antipyretic tablets for mild fever and body ache.',
    description: 'Paracetamol 650 mg tablets formulated for temporary relief of mild-to-moderate aches, headache, and fever. Always follow dosing intervals printed on the pack or advised by a healthcare professional.',
    key_features: ['650 mg Paracetamol IP per tablet', 'Blister strip of 15 tablets', 'Gentle on stomach when used as directed'],
    ingredients: 'Paracetamol IP 650 mg, standard pharmaceutical excipients.',
    usage_info: 'Adults: Read package label carefully and do not exceed recommended daily maximum. Consult a physician if symptoms persist beyond 3 days.',
    storage_info: 'Store below 30°C in a dry place, protected from moisture.',
    manufacturer: 'Micro Labs Ltd., Bengaluru',
    mrp: 35, discount_percent: 14, stock: 120, rating: 4.8, review_count: 342,
    prescription_required: 0, is_featured: 1, is_offer: 0, offer_label: ''
  },
  {
    name: 'Cetirizine 10 mg Allergy Relief Tablets (10s)',
    slug: 'cetirizine-10mg-allergy-10s',
    brand: 'Cipla Care',
    category_slug: 'medicines',
    health_condition: 'Cold & Immunity',
    product_type: 'OTC',
    short_description: 'Second-generation antihistamine for seasonal sneezing and mild allergic symptoms.',
    description: 'Cetirizine Hydrochloride 10 mg tablets used for temporary relief of sneezing, runny nose, and watery eyes associated with seasonal allergies. May cause mild drowsiness in some individuals.',
    key_features: ['Once-daily 10 mg formulation', 'Strip of 10 tablets', 'Quality-assured blister packaging'],
    ingredients: 'Cetirizine Hydrochloride IP 10 mg.',
    usage_info: 'Use as directed on the label or by a pharmacist. Avoid driving if you experience drowsiness.',
    storage_info: 'Keep in original blister pack below 25°C.',
    manufacturer: 'Cipla Ltd., Mumbai',
    mrp: 42, discount_percent: 15, stock: 85, rating: 4.6, review_count: 184,
    prescription_required: 0, is_featured: 0, is_offer: 1, offer_label: 'Save 15%'
  },
  {
    name: 'Digene Antacid Mint Chewable Tablets (15s)',
    slug: 'digene-antacid-mint-15s',
    brand: 'Abbott',
    category_slug: 'medicines',
    health_condition: 'Digestive Health',
    product_type: 'OTC',
    short_description: 'Sugar-free mint antacid tablets for occasional acidity and heartburn comfort.',
    description: 'Balanced antacid tablet combination offering quick neutralisation of excess stomach acid to ease occasional indigestion, gas, and heartburn.',
    key_features: ['Refreshing mint flavour', 'Easy-to-carry strip of 15', 'Dual antacid & anti-flatulent blend'],
    ingredients: 'Dried Aluminium Hydroxide, Magnesium Hydroxide, Simethicone.',
    usage_info: 'Chew 1–2 tablets after meals as directed on the pack. Do not take simultaneously with other oral medicines without pharmacist advice.',
    storage_info: 'Store in a cool, dry place.',
    manufacturer: 'Abbott India Ltd., Mumbai',
    mrp: 30, discount_percent: 10, stock: 140, rating: 4.7, review_count: 290,
    prescription_required: 0, is_featured: 1, is_offer: 0, offer_label: ''
  },
  {
    name: 'Amoxicillin 500 mg Capsules (Strip of 10)',
    slug: 'amoxicillin-500mg-capsules-10',
    brand: 'Sun Pharma',
    category_slug: 'medicines',
    health_condition: 'Respiratory Care',
    product_type: 'Rx',
    short_description: 'Prescription antibiotic capsule. Valid doctor prescription required for dispensing.',
    description: 'Broad-spectrum penicillin antibiotic dispensed strictly against a valid prescription from a registered medical practitioner and verified by a qualified PILLPOINT pharmacist.',
    key_features: ['Schedule H prescription medication', 'Pharmacist verification mandatory', 'Tamper-evident blister strip'],
    ingredients: 'Amoxicillin Trihydrate equivalent to Amoxicillin 500 mg.',
    usage_info: 'Take strictly as prescribed by your physician. Complete the full prescribed course.',
    storage_info: 'Store below 25°C in a dry place.',
    manufacturer: 'Sun Pharmaceutical Industries Ltd.',
    mrp: 98, discount_percent: 10, stock: 45, rating: 4.8, review_count: 74,
    prescription_required: 1, is_featured: 0, is_offer: 0, offer_label: ''
  },
  {
    name: 'Metformin 500 mg Sustained Release Tablets (15s)',
    slug: 'metformin-500mg-sr-15s',
    brand: 'USV Pharma',
    category_slug: 'medicines',
    health_condition: 'Diabetes Care',
    product_type: 'Rx',
    short_description: 'Prescription glycemic management medication. Requires verified prescription.',
    description: 'Sustained-release Metformin Hydrochloride 500 mg tablets dispensed only after review and approval of a valid prescription by a licensed pharmacist.',
    key_features: ['Sustained-release tablet matrix', 'Requires valid doctor prescription', 'Quality-checked batch supply'],
    ingredients: 'Metformin Hydrochloride IP 500 mg (Sustained Release).',
    usage_info: 'Strictly as directed by your endocrinologist or physician, typically with meals.',
    storage_info: 'Store below 30°C away from moisture.',
    manufacturer: 'USV Pvt. Ltd., Mumbai',
    mrp: 68, discount_percent: 12, stock: 60, rating: 4.9, review_count: 112,
    prescription_required: 1, is_featured: 0, is_offer: 0, offer_label: ''
  },
  {
    name: 'Electral ORS Hydration Powder Sachet (21.8 g)',
    slug: 'electral-ors-hydration-21g',
    brand: 'FDC Limited',
    category_slug: 'medicines',
    health_condition: 'Digestive Health',
    product_type: 'OTC',
    short_description: 'WHO-recommended oral rehydration salts for restoring fluids and electrolytes.',
    description: 'Balanced glucose-electrolyte oral rehydration powder that helps restore lost fluids and essential salts during mild dehydration or heat exhaustion.',
    key_features: ['Standard WHO-formula ORS', '21.8 g single-litre sachet', 'Rapid fluid & electrolyte replenishment'],
    ingredients: 'Sodium Chloride, Potassium Chloride, Sodium Citrate, Dextrose Anhydrous.',
    usage_info: 'Dissolve entire contents of one packet in 1 litre of clean drinking water. Consume within 24 hours.',
    storage_info: 'Keep sachet sealed in a dry place.',
    manufacturer: 'FDC Limited, Maharashtra',
    mrp: 24, discount_percent: 8, stock: 210, rating: 4.9, review_count: 410,
    prescription_required: 0, is_featured: 1, is_offer: 0, offer_label: ''
  },

  // Skin Care (4)
  {
    name: 'Cetaphil Gentle Skin Cleanser (250 ml)',
    slug: 'cetaphil-gentle-skin-cleanser-250ml',
    brand: 'Galderma',
    category_slug: 'skin-care',
    health_condition: 'Skin Care',
    product_type: 'Personal Care',
    short_description: 'Soap-free, fragrance-free hydrating face wash for dry and sensitive skin.',
    description: 'Dermatologist-recommended gentle cleanser enriched with niacinamide, panthenol, and glycerin to cleanse dirt and impurities while preserving the skin moisture barrier.',
    key_features: ['Non-comedogenic & fragrance-free', 'With Vitamin B3 & Pro-Vitamin B5', 'Suitable for sensitive skin'],
    ingredients: 'Aqua, Glycerin, Cetearyl Alcohol, Panthenol, Niacinamide.',
    usage_info: 'Apply gently to face, massage lightly, and rinse with water or wipe with a soft cloth.',
    storage_info: 'Keep bottle closed at room temperature.',
    manufacturer: 'Galderma India Pvt. Ltd.',
    mrp: 685, discount_percent: 12, stock: 64, rating: 4.8, review_count: 518,
    prescription_required: 0, is_featured: 1, is_offer: 1, offer_label: 'Best Seller'
  },
  {
    name: 'La Shield SPF 50 Matte Sunscreen Gel (50 g)',
    slug: 'la-shield-spf50-matte-gel-50g',
    brand: 'Glenmark',
    category_slug: 'skin-care',
    health_condition: 'Skin Care',
    product_type: 'Personal Care',
    short_description: 'Broad-spectrum UVA/UVB matte gel sunscreen with non-greasy daily finish.',
    description: 'Oil-free, water-resistant sunscreen gel offering broad-spectrum SPF 50 PA+++ protection against daily sun exposure without leaving a heavy white cast.',
    key_features: ['SPF 50 PA+++ broad spectrum', 'Oil-free & non-comedogenic', 'Sweat & water resistant'],
    ingredients: 'Octyl Methoxycinnamate, Zinc Oxide, Titanium Dioxide, Vitamin E.',
    usage_info: 'Apply generously 15 minutes before sun exposure. Reapply every 3–4 hours outdoors.',
    storage_info: 'Store below 30°C.',
    manufacturer: 'Glenmark Pharmaceuticals Ltd.',
    mrp: 790, discount_percent: 18, stock: 52, rating: 4.7, review_count: 263,
    prescription_required: 0, is_featured: 1, is_offer: 1, offer_label: '18% Off'
  },
  {
    name: 'Venusia Max Intensive Moisturizing Lotion (300 g)',
    slug: 'venusia-max-moisturizing-lotion-300g',
    brand: 'Dr. Reddy’s',
    category_slug: 'skin-care',
    health_condition: 'Skin Care',
    product_type: 'Personal Care',
    short_description: 'Four-butter daily moisturizer with Shea, Aloe, Cocoa, and Mango butter.',
    description: 'Paraben-free intensive moisturizer formulated for dry to very dry skin to provide long-lasting hydration and soft skin texture.',
    key_features: ['Shea, Cocoa, Mango & Aloe butters', 'Non-greasy absorption', 'Paraben-free formula'],
    ingredients: 'Shea Butter, Aloe Butter, Cocoa Butter, Mango Butter, Glycerin.',
    usage_info: 'Apply evenly on clean skin twice daily, especially after bathing.',
    storage_info: 'Store away from heat and direct sunlight.',
    manufacturer: 'Dr. Reddy’s Laboratories Ltd.',
    mrp: 615, discount_percent: 15, stock: 48, rating: 4.7, review_count: 195,
    prescription_required: 0, is_featured: 0, is_offer: 1, offer_label: 'Top Rated'
  },
  {
    name: 'Salicylic Acid 2% Clarifying Face Wash (100 ml)',
    slug: 'salicylic-acid-2-face-wash-100ml',
    brand: 'Minimalist Care',
    category_slug: 'skin-care',
    health_condition: 'Skin Care',
    product_type: 'Personal Care',
    short_description: 'Oil-control daily face wash formulated to unclog pores gently.',
    description: 'Sulfate-free daily cleanser with 2% salicylic acid and soothing zinc PCA to help remove excess sebum and keep pores clear without over-drying.',
    key_features: ['2% Salicylic Acid (BHA)', 'Sulfate-free & fragrance-free', 'Balances excess oil'],
    ingredients: 'Salicylic Acid 2%, Zinc PCA, Panthenol, Aqua.',
    usage_info: 'Massage onto wet face for 30 seconds and rinse thoroughly. Use sunscreen during daytime.',
    storage_info: 'Store in a cool place.',
    manufacturer: 'Uprising Science Pvt. Ltd.',
    mrp: 299, discount_percent: 10, stock: 75, rating: 4.6, review_count: 309,
    prescription_required: 0, is_featured: 0, is_offer: 0, offer_label: ''
  },

  // Vitamins & Supplements (5)
  {
    name: 'Limcee Vitamin C 500 mg Chewable Tablets (15s)',
    slug: 'limcee-vitamin-c-500mg-15s',
    brand: 'Abbott',
    category_slug: 'vitamins-supplements',
    health_condition: 'Cold & Immunity',
    product_type: 'Wellness',
    short_description: 'Tangy orange-flavoured Vitamin C supplement tablets for daily antioxidant support.',
    description: 'Chewable ascorbic acid 500 mg tablets supporting everyday immune health, iron absorption, and collagen synthesis as part of a balanced diet.',
    key_features: ['500 mg Vitamin C per tablet', 'Pleasant orange chewable taste', 'Pack of 15 tablets'],
    ingredients: 'Ascorbic Acid, Sodium Ascorbate equivalent to Vitamin C 500 mg.',
    usage_info: 'Chew 1 tablet daily or as recommended by a healthcare professional.',
    storage_info: 'Protect from light and moisture.',
    manufacturer: 'Abbott Healthcare Pvt. Ltd.',
    mrp: 28, discount_percent: 10, stock: 180, rating: 4.9, review_count: 540,
    prescription_required: 0, is_featured: 1, is_offer: 0, offer_label: ''
  },
  {
    name: 'Zincovit Multivitamin & Mineral Tablets (15s)',
    slug: 'zincovit-multivitamin-15s',
    brand: 'Apex Labs',
    category_slug: 'vitamins-supplements',
    health_condition: 'Cold & Immunity',
    product_type: 'Wellness',
    short_description: 'Daily multivitamin with Zinc, Vitamin D3, B-Complex, and Grape Seed extract.',
    description: 'Comprehensive nutritional supplement formulated with essential vitamins, zinc, and grape seed extract to support daily energy metabolism and general wellbeing.',
    key_features: ['With Grape Seed Extract & Zinc', 'Supports daily micronutrient intake', 'Strip of 15 film-coated tablets'],
    ingredients: 'Vitamins A, B1, B2, B6, B12, C, D3, E, Zinc Sulphate, Grape Seed Extract.',
    usage_info: '1 tablet daily after a meal or as advised by your doctor.',
    storage_info: 'Store below 25°C in a dry place.',
    manufacturer: 'Apex Laboratories Pvt. Ltd., Chennai',
    mrp: 110, discount_percent: 12, stock: 150, rating: 4.8, review_count: 422,
    prescription_required: 0, is_featured: 1, is_offer: 1, offer_label: 'Popular'
  },
  {
    name: 'Triple Strength Omega-3 Fish Oil Capsules (60s)',
    slug: 'triple-strength-omega3-60s',
    brand: 'HealthKart',
    category_slug: 'vitamins-supplements',
    health_condition: 'Heart Health',
    product_type: 'Wellness',
    short_description: 'Enteric-coated EPA & DHA capsules supporting heart and joint wellness.',
    description: 'Purified molecularly distilled Omega-3 fish oil softgels with enteric coating to reduce fishy aftertaste while supporting cardiovascular and cognitive wellness.',
    key_features: ['1000 mg Fish Oil (EPA + DHA)', 'Enteric-coated for zero burps', '60 softgel bottle'],
    ingredients: 'Refined Fish Oil, EPA, DHA, Mixed Tocopherols.',
    usage_info: 'Take 1 softgel daily after a meal with water.',
    storage_info: 'Keep tightly capped in a cool place.',
    manufacturer: 'Bright Lifecare Pvt. Ltd.',
    mrp: 699, discount_percent: 25, stock: 72, rating: 4.7, review_count: 280,
    prescription_required: 0, is_featured: 1, is_offer: 1, offer_label: 'Deal 25% Off'
  },
  {
    name: 'Calcium + Vitamin D3 Bone Support Tablets (60s)',
    slug: 'calcium-vitamin-d3-60s',
    brand: 'Carbamide Forte',
    category_slug: 'vitamins-supplements',
    health_condition: 'Elderly Care',
    product_type: 'Wellness',
    short_description: 'Calcium Citrate Malate with Vitamin D3 and Magnesium for bone strength.',
    description: 'Easily absorbable Calcium Citrate Malate combined with Vitamin D3 and Magnesium to help maintain everyday bone density and muscle function.',
    key_features: ['High-absorption Calcium Citrate Malate', 'Enriched with Vitamin D3 & K2', '60 vegetarian tablets'],
    ingredients: 'Calcium Citrate Malate, Magnesium Hydroxide, Vitamin D3, Zinc.',
    usage_info: 'Take 1–2 tablets daily with meals or as advised by a nutritionist.',
    storage_info: 'Store in a cool, dry place.',
    manufacturer: 'Novus Life Sciences Pvt. Ltd.',
    mrp: 499, discount_percent: 20, stock: 88, rating: 4.6, review_count: 168,
    prescription_required: 0, is_featured: 0, is_offer: 1, offer_label: 'Save 20%'
  },
  {
    name: 'Women’s Daily Multivitamin + Iron & Biotin (60s)',
    slug: 'womens-daily-multivitamin-60s',
    brand: 'PILLPOINT Wellness',
    category_slug: 'vitamins-supplements',
    health_condition: "Women's Wellness",
    product_type: 'Wellness',
    short_description: 'Tailored daily micronutrients with Iron, Folic Acid, Calcium, and Biotin.',
    description: 'Balanced daily vitamin and mineral blend designed for women’s nutritional needs, featuring gentle iron, folic acid, vitamin D, and biotin.',
    key_features: ['30+ essential nutrients', 'Gentle non-constipating iron', 'Vegetarian formulation'],
    ingredients: 'Ferrous Bisglycinate, Folic Acid, Biotin, Vitamin D3, Calcium, B-Complex.',
    usage_info: '1 tablet daily after breakfast.',
    storage_info: 'Keep out of reach of children.',
    manufacturer: 'PILLPOINT Wellness Labs',
    mrp: 549, discount_percent: 22, stock: 95, rating: 4.8, review_count: 145,
    prescription_required: 0, is_featured: 1, is_offer: 1, offer_label: 'Wellness Pick'
  },

  // Health Devices (4)
  {
    name: 'Omron Digital Flexible Tip Thermometer (MC-246)',
    slug: 'omron-digital-thermometer-mc246',
    brand: 'Omron',
    category_slug: 'health-devices',
    health_condition: 'Cold & Immunity',
    product_type: 'Device',
    short_description: 'Fast, accurate waterproof digital thermometer for oral and underarm use.',
    description: 'Reliable digital clinical thermometer with water-resistant body, memory recall of last reading, and beep alert when measurement completes.',
    key_features: ['Last reading memory', 'Water-resistant sensor tip', 'Buzzer notification & auto-off'],
    ingredients: 'Medical-grade ABS housing, replaceable LR41 button battery.',
    usage_info: 'Clean probe before and after use. Place under tongue or arm until beep sounds.',
    storage_info: 'Store in provided protective case.',
    manufacturer: 'Omron Healthcare India',
    mrp: 350, discount_percent: 15, stock: 58, rating: 4.8, review_count: 390,
    prescription_required: 0, is_featured: 1, is_offer: 1, offer_label: 'Essential'
  },
  {
    name: 'Omron Automatic Blood Pressure Monitor (HEM-7120)',
    slug: 'omron-bp-monitor-hem7120',
    brand: 'Omron',
    category_slug: 'health-devices',
    health_condition: 'Heart Health',
    product_type: 'Device',
    short_description: 'Upper-arm automatic BP monitor with Intellisense inflation technology.',
    description: 'Clinically validated upper-arm digital blood pressure monitor featuring hypertension indicator, irregular heartbeat detection, and comfortable medium cuff.',
    key_features: ['Intellisense gentle cuff inflation', 'Cuff wrapping guide', 'Hypertension & body movement indicator'],
    ingredients: 'Monitor unit, Medium Arm Cuff (22–32 cm), 4x AA batteries.',
    usage_info: 'Sit quietly for 5 minutes before measuring with arm resting at heart level.',
    storage_info: 'Keep cuff flat and store in pouch.',
    manufacturer: 'Omron Healthcare Co. Ltd.',
    mrp: 2490, discount_percent: 20, stock: 34, rating: 4.9, review_count: 465,
    prescription_required: 0, is_featured: 1, is_offer: 1, offer_label: '20% Off'
  },
  {
    name: 'Dr. Trust Fingertip Pulse Oximeter (OLED)',
    slug: 'dr-trust-pulse-oximeter-oled',
    brand: 'Dr. Trust',
    category_slug: 'health-devices',
    health_condition: 'Respiratory Care',
    product_type: 'Device',
    short_description: 'Portable fingertip SpO2 and pulse rate monitor with bright dual-color OLED.',
    description: 'Compact, lightweight fingertip pulse oximeter displaying blood oxygen saturation (SpO2) and pulse rate within seconds.',
    key_features: ['Dual-color multi-direction OLED', 'Hypoallergenic silicone finger chamber', 'Auto power-off after 8 seconds'],
    ingredients: 'Oximeter unit, lanyard, 2x AAA batteries.',
    usage_info: 'Rest hand calmly on flat surface and insert finger fully into chamber.',
    storage_info: 'Avoid moisture and extreme temperatures.',
    manufacturer: 'Nureca Ltd.',
    mrp: 1999, discount_percent: 35, stock: 42, rating: 4.6, review_count: 215,
    prescription_required: 0, is_featured: 0, is_offer: 1, offer_label: '35% Off'
  },
  {
    name: 'Rossmax Piston Compressor Nebulizer',
    slug: 'rossmax-compressor-nebulizer',
    brand: 'Rossmax',
    category_slug: 'health-devices',
    health_condition: 'Respiratory Care',
    product_type: 'Device',
    short_description: 'Home aerosol therapy nebulizer with adult & pediatric masks.',
    description: 'Consistent fine-particle compressor nebulizer designed for comfortable home respiratory care for both adults and children.',
    key_features: ['Fine particle MMAD output', 'Includes adult & child masks', 'Built-in handle & air filters'],
    ingredients: 'Compressor unit, medication cup, air tube, adult & child masks.',
    usage_info: 'Use only with prescribed nebulizer solutions as directed by your doctor.',
    storage_info: 'Wash and air-dry mask and cup after every use.',
    manufacturer: 'Rossmax Swiss GmbH',
    mrp: 2250, discount_percent: 18, stock: 25, rating: 4.7, review_count: 112,
    prescription_required: 0, is_featured: 0, is_offer: 0, offer_label: ''
  },

  // Diabetes Care (3)
  {
    name: 'Accu-Chek Active Blood Glucose Monitor Kit + 10 Strips',
    slug: 'accu-chek-active-glucose-monitor',
    brand: 'Roche',
    category_slug: 'diabetes-care',
    health_condition: 'Diabetes Care',
    product_type: 'Device',
    short_description: 'Easy-to-read glucometer with lancet device and 10 starter test strips.',
    description: 'Accurate blood glucose monitoring kit featuring large display, 5-second test result, and 500-reading memory to track daily trends.',
    key_features: ['5-second rapid glucose check', '500-value memory storage', 'Includes Softclix lancing device & 10 strips'],
    ingredients: 'Meter, Softclix lancet pen, 10 lancets, 10 test strips, carry pouch.',
    usage_info: 'Wash and dry hands thoroughly before pricking side of fingertip.',
    storage_info: 'Keep test strip vial tightly closed.',
    manufacturer: 'Roche Diabetes Care',
    mrp: 1699, discount_percent: 24, stock: 46, rating: 4.8, review_count: 512,
    prescription_required: 0, is_featured: 1, is_offer: 1, offer_label: 'Best Seller'
  },
  {
    name: 'Accu-Chek Active Test Strips (Pack of 50)',
    slug: 'accu-chek-active-strips-50',
    brand: 'Roche',
    category_slug: 'diabetes-care',
    health_condition: 'Diabetes Care',
    product_type: 'Device',
    short_description: 'Refill pack of 50 blood glucose test strips for Accu-Chek Active meters.',
    description: 'Easy-to-handle wide blood glucose test strips requiring only a tiny blood sample with visual double-check option.',
    key_features: ['50 sealed test strips', 'Tiny 1–2 µL blood sample', 'Easy out-of-meter dosing'],
    ingredients: '50 test strips in moisture-lock vial.',
    usage_info: 'Verify expiry date on vial before use. Do not refrigerate strips.',
    storage_info: 'Store between 2°C and 30°C.',
    manufacturer: 'Roche Diabetes Care',
    mrp: 1099, discount_percent: 12, stock: 95, rating: 4.8, review_count: 340,
    prescription_required: 0, is_featured: 0, is_offer: 0, offer_label: ''
  },
  {
    name: 'Sugar Free Gold Low-Calorie Sweetener (500 Pellets)',
    slug: 'sugar-free-gold-500-pellets',
    brand: 'Zydus Wellness',
    category_slug: 'diabetes-care',
    health_condition: 'Diabetes Care',
    product_type: 'Wellness',
    short_description: 'Calorie-conscious tabletop sweetener pellets for tea and coffee.',
    description: 'Convenient dispenser of 500 low-calorie aspartame sweetener pellets where one pellet matches the sweetness of one teaspoon of sugar.',
    key_features: ['Zero added sugar', 'Compact pocket dispenser', '500 quick-dissolve pellets'],
    ingredients: 'Lactose, Aspartame, Croscarmellose Sodium.',
    usage_info: 'Drop 1 pellet into hot or cold beverages as preferred. Contains Phenylalanine.',
    storage_info: 'Keep away from dampness.',
    manufacturer: 'Zydus Wellness Ltd.',
    mrp: 310, discount_percent: 10, stock: 110, rating: 4.6, review_count: 198,
    prescription_required: 0, is_featured: 0, is_offer: 0, offer_label: ''
  },

  // Nutrition (3)
  {
    name: 'Ensure Vanilla Complete Balanced Nutrition (400 g)',
    slug: 'ensure-vanilla-nutrition-400g',
    brand: 'Abbott',
    category_slug: 'nutrition',
    health_condition: 'Elderly Care',
    product_type: 'Wellness',
    short_description: 'Adult nutritional drink with 32 vitamins & minerals and prebiotic FOS.',
    description: 'Scientifically formulated adult nutrition powder providing balanced protein, vitamin D, calcium, and antioxidants to support daily strength and active living.',
    key_features: ['32 essential nutrients', 'With prebiotic FOS for gut comfort', 'Trans-fat & gluten free'],
    ingredients: 'Skim Milk Powder, Maltodextrin, Soy Protein Isolate, Vitamins & Minerals.',
    usage_info: 'Mix 6 scoops in 190 ml cool water and stir until smooth.',
    storage_info: 'Keep jar tightly lidded and use within 3 weeks of opening.',
    manufacturer: 'Abbott Nutrition',
    mrp: 790, discount_percent: 10, stock: 68, rating: 4.8, review_count: 334,
    prescription_required: 0, is_featured: 1, is_offer: 0, offer_label: ''
  },
  {
    name: 'Protinex Original Rich Chocolate Drink Mix (400 g)',
    slug: 'protinex-chocolate-400g',
    brand: 'Danone',
    category_slug: 'nutrition',
    health_condition: "Men's Wellness",
    product_type: 'Wellness',
    short_description: 'High-protein daily nutritional mix enriched with 10 immuno-nutrients.',
    description: 'Hydrolysed protein beverage mix fortified with iron, calcium, and vitamins to support daily protein intake for busy adults.',
    key_features: ['34g protein per 100g powder', 'Zero added sugar variant', 'Rich chocolate flavour'],
    ingredients: 'Peanut Protein Hydrolysate, Malt Extract, Cocoa, Vitamins & Minerals.',
    usage_info: 'Stir 2–3 heaped tablespoons into 200 ml warm or cold milk.',
    storage_info: 'Keep lid tightly closed in a dry place.',
    manufacturer: 'Nutricia International Pvt. Ltd.',
    mrp: 675, discount_percent: 14, stock: 74, rating: 4.7, review_count: 256,
    prescription_required: 0, is_featured: 0, is_offer: 1, offer_label: '14% Off'
  },
  {
    name: 'Isabgol Psyllium Husk Natural Fiber (200 g)',
    slug: 'isabgol-psyllium-husk-200g',
    brand: 'PILLPOINT Naturals',
    category_slug: 'nutrition',
    health_condition: 'Digestive Health',
    product_type: 'Wellness',
    short_description: '100% pure soluble dietary fiber for gentle digestive regularity.',
    description: 'Natural plant-based soluble fiber derived from Plantago ovata husks to support daily dietary fiber intake and healthy bowel regularity.',
    key_features: ['100% pure psyllium husk', 'No artificial flavours or colours', '200 g resealable pouch'],
    ingredients: 'Pure Psyllium Seed Husk (Isabgol) 100%.',
    usage_info: 'Mix 1–2 teaspoons in a full glass of water or milk and drink immediately, followed by extra water.',
    storage_info: 'Reseal tightly after use.',
    manufacturer: 'PILLPOINT Naturals',
    mrp: 245, discount_percent: 16, stock: 92, rating: 4.7, review_count: 138,
    prescription_required: 0, is_featured: 0, is_offer: 0, offer_label: ''
  },

  // Oral Care (3)
  {
    name: 'Sensodyne Rapid Relief Toothpaste (80 g)',
    slug: 'sensodyne-rapid-relief-80g',
    brand: 'Haleon',
    category_slug: 'oral-care',
    health_condition: 'Oral Care',
    product_type: 'Personal Care',
    short_description: 'Clinically proven toothpaste that builds a protective barrier over sensitive areas.',
    description: 'Stannous fluoride toothpaste formulated to help relieve tooth sensitivity rapidly while providing daily cavity protection and fresh breath.',
    key_features: ['Fast sensitivity protection', 'With fluoride for enamel strength', 'Refreshing mint taste'],
    ingredients: 'Glycerin, PEG-8, Hydrated Silica, Stannous Fluoride.',
    usage_info: 'Brush twice daily for 2 minutes; avoid swallowing.',
    storage_info: 'Replace cap after use.',
    manufacturer: 'Haleon India',
    mrp: 225, discount_percent: 11, stock: 130, rating: 4.8, review_count: 408,
    prescription_required: 0, is_featured: 1, is_offer: 0, offer_label: ''
  },
  {
    name: 'Listerine Cool Mint Antiseptic Mouthwash (500 ml)',
    slug: 'listerine-cool-mint-500ml',
    brand: 'Kenvue',
    category_slug: 'oral-care',
    health_condition: 'Oral Care',
    product_type: 'Personal Care',
    short_description: 'Essential-oil oral rinse for 24-hour plaque and fresh breath protection.',
    description: 'Refreshing cool mint mouthwash powered by four essential oils to help reduce oral bacteria that cause plaque and bad breath.',
    key_features: ['4 essential oils formula', 'Reaches areas brushing misses', '500 ml family bottle'],
    ingredients: 'Eucalyptol, Menthol, Methyl Salicylate, Thymol.',
    usage_info: 'Rinse full strength with 20 ml for 30 seconds twice daily after brushing. Do not swallow.',
    storage_info: 'Store at room temperature.',
    manufacturer: 'Kenvue India',
    mrp: 330, discount_percent: 15, stock: 80, rating: 4.7, review_count: 230,
    prescription_required: 0, is_featured: 0, is_offer: 1, offer_label: 'Save 15%'
  },
  {
    name: 'Oral-B UltraThin Sensitive Soft Toothbrush (Pack of 3)',
    slug: 'oral-b-ultrathin-soft-3pack',
    brand: 'Oral-B',
    category_slug: 'oral-care',
    health_condition: 'Oral Care',
    product_type: 'Personal Care',
    short_description: 'Ultra-soft tapered bristles designed for gentle gumline cleaning.',
    description: 'Multi-pack of 3 soft-bristle manual toothbrushes engineered with 0.01 mm ultra-thin bristle tips to clean gently along the gumline.',
    key_features: ['Ultra-thin 0.01 mm bristle tips', 'Gentle on sensitive gums', 'Value pack of 3'],
    ingredients: 'BPA-free handle, soft PBT bristles.',
    usage_info: 'Replace toothbrush every 3 months or sooner if bristles fray.',
    storage_info: 'Rinse cleanly and store upright.',
    manufacturer: 'Procter & Gamble Hygiene',
    mrp: 195, discount_percent: 20, stock: 95, rating: 4.7, review_count: 175,
    prescription_required: 0, is_featured: 0, is_offer: 1, offer_label: 'Combo Pack'
  },

  // Personal Care (3)
  {
    name: 'Savlon Moisture Shield Handwash Refill (750 ml)',
    slug: 'savlon-moisture-handwash-750ml',
    brand: 'ITC Savlon',
    category_slug: 'personal-care',
    health_condition: 'Cold & Immunity',
    product_type: 'Personal Care',
    short_description: 'Dermatologically tested liquid handwash with mild moisturizers.',
    description: 'Everyday liquid handwash that cleanses hands effectively while helping keep skin soft with added moisturizing agents.',
    key_features: ['99.9% germ removal with proper wash', 'pH-balanced gentle lather', 'Value 750 ml refill pouch'],
    ingredients: 'Aqua, Sodium Laureth Sulfate, Glycerin, Mild Fragrance.',
    usage_info: 'Lather onto wet hands for 20 seconds and rinse thoroughly.',
    storage_info: 'Keep pouch sealed upright.',
    manufacturer: 'ITC Limited',
    mrp: 199, discount_percent: 20, stock: 160, rating: 4.8, review_count: 312,
    prescription_required: 0, is_featured: 0, is_offer: 1, offer_label: 'Value Refill'
  },
  {
    name: 'VWash Plus Expert Intimate Hygiene Wash (200 ml)',
    slug: 'vwash-plus-intimate-wash-200ml',
    brand: 'HUL',
    category_slug: 'personal-care',
    health_condition: "Women's Wellness",
    product_type: 'Personal Care',
    short_description: 'Lactic-acid pH 3.5 intimate wash enriched with tea tree and sea buckthorn oil.',
    description: 'Gentle soap-free daily intimate wash formulated to help support natural pH balance and everyday freshness.',
    key_features: ['Lactic acid pH 3.5 balanced', 'Paraben & SLS free', 'With Tea Tree & Sea Buckthorn'],
    ingredients: 'Lactic Acid, Tea Tree Oil, Sea Buckthorn Oil, Aqua.',
    usage_info: 'Use a small amount externally during shower and rinse with water.',
    storage_info: 'External use only. Store below 30°C.',
    manufacturer: 'Hindustan Unilever Ltd.',
    mrp: 360, discount_percent: 15, stock: 88, rating: 4.8, review_count: 274,
    prescription_required: 0, is_featured: 0, is_offer: 0, offer_label: ''
  },
  {
    name: 'Nivea Men Sensitive Cooling After Shave Lotion (100 ml)',
    slug: 'nivea-men-sensitive-aftershave-100ml',
    brand: 'Nivea',
    category_slug: 'personal-care',
    health_condition: "Men's Wellness",
    product_type: 'Personal Care',
    short_description: '0% alcohol cooling balm with chamomile to soothe post-shave skin.',
    description: 'Alcohol-free soothing aftershave formula enriched with chamomile and seaweed extracts to calm razor irritation without stinging.',
    key_features: ['0% ethyl alcohol formula', 'Chamomile & cooling extracts', 'Dermatologically approved'],
    ingredients: 'Aqua, Glycerin, Chamomilla Recutita Extract, Panthenol.',
    usage_info: 'Apply gently to face and neck immediately after shaving.',
    storage_info: 'Store at room temperature.',
    manufacturer: 'Beiersdorf India',
    mrp: 345, discount_percent: 12, stock: 65, rating: 4.7, review_count: 142,
    prescription_required: 0, is_featured: 0, is_offer: 0, offer_label: ''
  },

  // Hair Care (2)
  {
    name: 'Sebamed Anti-Hairloss Shampoo (200 ml)',
    slug: 'sebamed-anti-hairloss-shampoo-200ml',
    brand: 'Sebamed',
    category_slug: 'hair-care',
    health_condition: 'Skin Care',
    product_type: 'Personal Care',
    short_description: 'pH 5.5 soap-free scalp cleanser with NHE complex and caffeine.',
    description: 'Gentle daily shampoo with skin-friendly pH 5.5, ginkgo biloba, and caffeine to cleanse the scalp cleanly and support healthy hair structure.',
    key_features: ['pH 5.5 scalp barrier friendly', 'Free of parabens & silicones', 'With NHE & Caffeine'],
    ingredients: 'Aqua, Cocamidopropyl Betaine, Caffeine, Ginkgo Biloba Leaf Extract.',
    usage_info: 'Massage gently into wet scalp for 2 minutes and rinse well.',
    storage_info: 'Keep tightly closed.',
    manufacturer: 'Sebapharma Germany / USV India',
    mrp: 670, discount_percent: 10, stock: 50, rating: 4.5, review_count: 164,
    prescription_required: 0, is_featured: 0, is_offer: 0, offer_label: ''
  },
  {
    name: 'Scalpe Plus Anti-Dandruff Expert Shampoo (75 ml)',
    slug: 'scalpe-plus-antidandruff-75ml',
    brand: 'Glenmark',
    category_slug: 'hair-care',
    health_condition: 'Skin Care',
    product_type: 'Personal Care',
    short_description: 'Ketoconazole & ZPTO scalp care shampoo for stubborn dandruff flaking.',
    description: 'Conditioning anti-dandruff shampoo formulated to help reduce scalp flaking and itching while leaving hair manageable.',
    key_features: ['Conditioning base prevents dryness', 'Twice-weekly scalp regimen', 'Dermatologist trusted'],
    ingredients: 'Ketoconazole 2% w/v, Zinc Pyrithione 1% w/v.',
    usage_info: 'Apply to wet scalp, leave for 3–5 minutes, and rinse. Use 2 times weekly or as advised.',
    storage_info: 'Store below 30°C.',
    manufacturer: 'Glenmark Pharmaceuticals Ltd.',
    mrp: 295, discount_percent: 12, stock: 72, rating: 4.8, review_count: 356,
    prescription_required: 0, is_featured: 1, is_offer: 0, offer_label: ''
  },

  // Baby Care (2)
  {
    name: 'Himalaya Gentle Baby Wash (400 ml)',
    slug: 'himalaya-gentle-baby-wash-400ml',
    brand: 'Himalaya',
    category_slug: 'baby-care',
    health_condition: 'Skin Care',
    product_type: 'Personal Care',
    short_description: 'Tear-free chick-pea and fenugreek baby cleanser for soft infant skin.',
    description: 'Mild, soap-free baby bath wash enriched with chickpea and green gram to cleanse gently while preserving natural moisture.',
    key_features: ['Tear-free & pH neutral', 'Free from parabens & synthetic colours', 'Easy pump dispenser'],
    ingredients: 'Chickpea Extract, Green Gram, Fenugreek, Aqua.',
    usage_info: 'Pour onto wet sponge or hand, apply gently to baby skin, and rinse.',
    storage_info: 'Store in a cool place.',
    manufacturer: 'Himalaya Wellness Company',
    mrp: 350, discount_percent: 18, stock: 84, rating: 4.8, review_count: 298,
    prescription_required: 0, is_featured: 0, is_offer: 1, offer_label: '18% Off'
  },
  {
    name: 'Sebamed Baby Rash Cream (100 ml)',
    slug: 'sebamed-baby-rash-cream-100ml',
    brand: 'Sebamed',
    category_slug: 'baby-care',
    health_condition: 'Skin Care',
    product_type: 'Personal Care',
    short_description: 'Panthenol & titanium dioxide protective barrier cream for diaper area.',
    description: 'Rich water-in-oil emulsion with chamomile and panthenol that forms a breathable protective layer to soothe delicate diaper-area skin.',
    key_features: ['pH 5.5 healthy skin mantle', 'With Panthenol & Squalane', 'Clinically tested for babies'],
    ingredients: 'Titanium Dioxide, Panthenol, Chamomile Extract, Squalane.',
    usage_info: 'Apply gently to clean, dry skin during diaper changes.',
    storage_info: 'Keep tube capped below 30°C.',
    manufacturer: 'Sebapharma GmbH',
    mrp: 495, discount_percent: 10, stock: 45, rating: 4.9, review_count: 210,
    prescription_required: 0, is_featured: 0, is_offer: 0, offer_label: ''
  },

  // First Aid (3)
  {
    name: 'Dettol Antiseptic Liquid First Aid Solution (550 ml)',
    slug: 'dettol-antiseptic-liquid-550ml',
    brand: 'Dettol',
    category_slug: 'first-aid',
    health_condition: 'Pain Relief',
    product_type: 'OTC',
    short_description: 'Trusted antiseptic liquid for minor cuts, scrapes, and household hygiene.',
    description: 'Concentrated antiseptic liquid used diluted with clean water for first-aid cleansing of minor cuts, grazes, and insect bites.',
    key_features: ['First aid for minor wounds', 'Dermatologically tested', '550 ml family bottle'],
    ingredients: 'Chloroxylenol IP 4.8% w/v, Pine Oil, Isopropyl Alcohol.',
    usage_info: 'Dilute 1 tablespoon in 250 ml clean water for minor cuts. External use only.',
    storage_info: 'Store upright away from children.',
    manufacturer: 'Reckitt Benckiser India',
    mrp: 245, discount_percent: 12, stock: 140, rating: 4.9, review_count: 580,
    prescription_required: 0, is_featured: 1, is_offer: 0, offer_label: ''
  },
  {
    name: 'Hansaplast Washproof Adhesive Bandages (Box of 50)',
    slug: 'hansaplast-washproof-bandages-50',
    brand: 'Hansaplast',
    category_slug: 'first-aid',
    health_condition: 'Pain Relief',
    product_type: 'OTC',
    short_description: 'Breathable water-resistant strips to protect minor cuts and blisters.',
    description: 'Flexible, washproof first-aid strips with a non-stick wound pad that shields minor scrapes from dirt and water.',
    key_features: ['Strong skin-friendly adhesion', 'Water-resistant backing', 'Non-stick protective pad'],
    ingredients: 'Breathable PE film, hypoallergenic acrylic adhesive.',
    usage_info: 'Clean and dry the area gently before applying strip. Replace daily.',
    storage_info: 'Store in a dry first-aid box.',
    manufacturer: 'Beiersdorf India',
    mrp: 150, discount_percent: 13, stock: 190, rating: 4.7, review_count: 245,
    prescription_required: 0, is_featured: 0, is_offer: 0, offer_label: ''
  },
  {
    name: 'Volini Pain Relief Spray (100 g)',
    slug: 'volini-pain-relief-spray-100g',
    brand: 'Sun Pharma',
    category_slug: 'first-aid',
    health_condition: 'Pain Relief',
    product_type: 'OTC',
    short_description: 'Topical fast-absorbing muscle and joint sprain comfort spray.',
    description: 'Topical analgesic spray formulated with diclofenac diethylamine, menthol, and methyl salicylate for localized muscle strain, backache, or joint stiffness.',
    key_features: ['360-degree easy spray nozzle', 'Quick-dry non-staining formula', 'Cooling menthol sensation'],
    ingredients: 'Diclofenac Diethylamine, Linseed Oil, Methyl Salicylate, Menthol.',
    usage_info: 'Spray from 5 cm distance on intact skin up to 3 times daily. Do not apply to broken skin.',
    storage_info: 'Pressurized container: keep away from heat/flames.',
    manufacturer: 'Sun Pharmaceutical Industries Ltd.',
    mrp: 350, discount_percent: 15, stock: 115, rating: 4.8, review_count: 430,
    prescription_required: 0, is_featured: 1, is_offer: 1, offer_label: '15% Off'
  },

  // Elderly Care (2)
  {
    name: 'Friends Classic Adult Diaper Pants – L (Pack of 10)',
    slug: 'friends-adult-diaper-pants-l-10',
    brand: 'Nobel Hygiene',
    category_slug: 'elderly-care',
    health_condition: 'Elderly Care',
    product_type: 'Personal Care',
    short_description: 'Breathable pull-up adult pants with up to 8-hour absorption comfort.',
    description: 'Soft cottony-feel adult pull-up pants with anti-leak leg cuffs and odor lock designed for dignified, comfortable senior care.',
    key_features: ['Waist size 30–56 inches (Large)', 'Up to 8 hours protection', 'Soft breathable waistband'],
    ingredients: 'Non-woven top sheet, super-absorbent polymer core.',
    usage_info: 'Pull up like regular underwear; tear side seams for easy removal.',
    storage_info: 'Keep pack in a clean, dry cupboard.',
    manufacturer: 'Nobel Hygiene Pvt. Ltd.',
    mrp: 550, discount_percent: 20, stock: 60, rating: 4.6, review_count: 148,
    prescription_required: 0, is_featured: 0, is_offer: 1, offer_label: '20% Off'
  },
  {
    name: 'Tynor Neoprene Hinged Knee Support (Large)',
    slug: 'tynor-hinged-knee-support-l',
    brand: 'Tynor',
    category_slug: 'elderly-care',
    health_condition: 'Elderly Care',
    product_type: 'Device',
    short_description: 'Orthopedic knee brace providing mild compression and lateral stability.',
    description: 'Four-way stretch neoprene knee sleeve with anatomical patellar opening for comfortable warmth, mild compression, and everyday joint support.',
    key_features: ['Breathable skin-friendly neoprene', 'Open patella comfort ring', 'Washable & durable'],
    ingredients: 'Medical-grade neoprene, nylon, elastic straps.',
    usage_info: 'Slide onto knee ensuring patella aligns with the front ring.',
    storage_info: 'Hand wash in cold water and air dry.',
    manufacturer: 'Tynor Orthotics Pvt. Ltd.',
    mrp: 720, discount_percent: 15, stock: 38, rating: 4.7, review_count: 124,
    prescription_required: 0, is_featured: 0, is_offer: 0, offer_label: ''
  },

  // Home Healthcare (2)
  {
    name: 'Dr. Morepen Electric Hot Water Heating Bag',
    slug: 'dr-morepen-electric-heating-bag',
    brand: 'Dr. Morepen',
    category_slug: 'home-healthcare',
    health_condition: 'Pain Relief',
    product_type: 'Device',
    short_description: 'Pre-filled rechargeable gel heating pouch for soothing warmth therapy.',
    description: 'Easy-to-use electric heat pouch that warms up in 5–8 minutes with automatic thermal cut-off to provide soothing warmth for tired muscles or winter comfort.',
    key_features: ['Auto thermal cut-off safety', 'Soft velvet outer cover', '5–8 minute quick charge'],
    ingredients: 'Pre-sealed heating gel pouch, detachable power cord.',
    usage_info: 'Charge flat on a non-metallic surface; always unplug before use.',
    storage_info: 'Store flat when cool.',
    manufacturer: 'Morepen Laboratories Ltd.',
    mrp: 599, discount_percent: 33, stock: 55, rating: 4.5, review_count: 270,
    prescription_required: 0, is_featured: 0, is_offer: 1, offer_label: 'Hot Deal'
  },
  {
    name: 'PILLPOINT 3-in-1 Facial & Nasal Steam Vaporizer',
    slug: 'pillpoint-steam-vaporizer',
    brand: 'PILLPOINT Care',
    category_slug: 'home-healthcare',
    health_condition: 'Respiratory Care',
    product_type: 'Device',
    short_description: 'Dual-attachment steam inhaler for soothing nasal and sinus comfort.',
    description: 'Shock-resistant plastic steam vaporizer with separate nasal and facial attachments to gently humidify dry nasal passages.',
    key_features: ['Nasal & facial masks included', 'Double-walled cool body', 'Quick steam in 90 seconds'],
    ingredients: 'Polypropylene body, stainless steel heating element.',
    usage_info: 'Fill with clean tap water up to mark; keep safe distance from steam nozzle.',
    storage_info: 'Empty water and dry completely after cooling.',
    manufacturer: 'PILLPOINT Care Devices',
    mrp: 450, discount_percent: 25, stock: 68, rating: 4.6, review_count: 190,
    prescription_required: 0, is_featured: 0, is_offer: 1, offer_label: '25% Off'
  },

  // Wellness Products (3)
  {
    name: 'Organic Tulsi Ginger Green Tea Bags (25s)',
    slug: 'organic-tulsi-ginger-tea-25s',
    brand: 'Organic India',
    category_slug: 'wellness-products',
    health_condition: 'Digestive Health',
    product_type: 'Wellness',
    short_description: 'Warming herbal infusion combining sacred Tulsi leaves with ginger root.',
    description: 'Certified organic loose-leaf infusion bags blending Rama, Krishna, and Vana Tulsi with aromatic ginger for comforting everyday hydration.',
    key_features: ['100% certified organic herbs', 'Unbleached staple-free tea bags', 'Naturally caffeine-low'],
    ingredients: 'Organic Tulsi Blend, Organic Ginger Root.',
    usage_info: 'Steep 1 infusion bag in freshly boiled water for 3–5 minutes.',
    storage_info: 'Keep box closed in a dry cupboard.',
    manufacturer: 'Organic India Pvt. Ltd.',
    mrp: 195, discount_percent: 10, stock: 105, rating: 4.8, review_count: 224,
    prescription_required: 0, is_featured: 0, is_offer: 0, offer_label: ''
  },
  {
    name: 'Vicks VapoRub Cough & Cold Balm (50 ml)',
    slug: 'vicks-vaporub-50ml',
    brand: 'Vicks',
    category_slug: 'wellness-products',
    health_condition: 'Cold & Immunity',
    product_type: 'OTC',
    short_description: 'Menthol, camphor, and eucalyptus soothing chest rub for colds.',
    description: 'Classic topical aromatic ointment releasing soothing vapors when applied externally to the chest, neck, and back.',
    key_features: ['Menthol, Camphor & Eucalyptus', 'Soothing aromatic vapors', '50 ml family jar'],
    ingredients: 'Camphor, Menthol, Eucalyptus Oil, Thymol, Turpentine Oil.',
    usage_info: 'Rub gently on chest and throat. External use only; do not place inside nostrils.',
    storage_info: 'Keep lid closed at room temperature.',
    manufacturer: 'Procter & Gamble Health',
    mrp: 175, discount_percent: 9, stock: 175, rating: 4.9, review_count: 615,
    prescription_required: 0, is_featured: 1, is_offer: 0, offer_label: ''
  },
  {
    name: 'Melatonin 3 mg + Chamomile Sleep Wellness Gummies (30s)',
    slug: 'melatonin-chamomile-gummies-30s',
    brand: 'PILLPOINT Wellness',
    category_slug: 'wellness-products',
    health_condition: "Women's Wellness",
    product_type: 'Wellness',
    short_description: 'Non-habit-forming berry gummies to support restful evening wind-down.',
    description: 'Plant-pectin berry gummies combining 3 mg melatonin with chamomile extract to support occasional sleep schedule adjustment.',
    key_features: ['3 mg Melatonin + Chamomile', 'Vegan pectin gummies', 'Zero artificial dyes'],
    ingredients: 'Melatonin 3 mg, Chamomile Flower Extract, L-Theanine, Fruit Pectin.',
    usage_info: 'Chew 1 gummy 30 minutes before bedtime. Do not drive after consuming.',
    storage_info: 'Store in a cool place away from direct heat.',
    manufacturer: 'PILLPOINT Wellness Labs',
    mrp: 499, discount_percent: 20, stock: 70, rating: 4.6, review_count: 132,
    prescription_required: 0, is_featured: 0, is_offer: 1, offer_label: 'Combo Ready'
  }
];

const LAB_TESTS = [
  {
    name: 'PILLPOINT Comprehensive Full Body Checkup',
    slug: 'comprehensive-full-body-checkup',
    category: 'Full Body Checkup',
    short_description: 'Complete preventive screening covering liver, kidney, lipid, thyroid, and CBC panels.',
    description: 'A thorough annual wellness panel covering 78 parameters across hematology, liver function, kidney function, blood glucose, lipid profile, and thyroid screening.',
    parameters_count: 78,
    parameters_list: ['Complete Blood Count (24)', 'Liver Function Test (11)', 'Kidney Function Test (8)', 'Lipid Profile (8)', 'Thyroid Profile T3/T4/TSH (3)', 'Fasting Blood Sugar & HbA1c (2)', 'Urine Routine (22)'],
    preparation_info: '10–12 hours overnight fasting required. Plain water is permitted.',
    sample_type: 'Blood & Urine',
    report_time: '24 Hours',
    mrp: 2999, discount_percent: 50, price: 1499, is_popular: 1
  },
  {
    name: 'Complete Blood Count (CBC) & ESR',
    slug: 'complete-blood-count-cbc',
    category: 'General Blood Tests',
    short_description: 'Evaluates red blood cells, white blood cells, hemoglobin, and platelet counts.',
    description: 'Standard hematology screen to assess general blood cell health, hemoglobin levels, and markers of general inflammation.',
    parameters_count: 26,
    parameters_list: ['Hemoglobin', 'RBC Count', 'WBC Total & Differential', 'Platelet Count', 'MCV / MCH / MCHC', 'ESR'],
    preparation_info: 'No fasting required.',
    sample_type: 'Blood',
    report_time: '12 Hours',
    mrp: 450, discount_percent: 33, price: 299, is_popular: 1
  },
  {
    name: 'HbA1c (Glycated Hemoglobin) & Fasting Glucose',
    slug: 'hba1c-fasting-glucose',
    category: 'Diabetes Tests',
    short_description: 'Measures 3-month average blood glucose control alongside fasting glucose.',
    description: 'Essential diabetes screening and monitoring duo reflecting average glycemic levels over the previous 8–12 weeks.',
    parameters_count: 3,
    parameters_list: ['HbA1c (%)', 'Estimated Average Glucose', 'Fasting Blood Glucose'],
    preparation_info: '8–10 hours fasting required for fasting glucose component.',
    sample_type: 'Blood',
    report_time: '18 Hours',
    mrp: 750, discount_percent: 33, price: 499, is_popular: 1
  },
  {
    name: 'Advanced Lipid & Cardiac Wellness Panel',
    slug: 'advanced-lipid-cardiac-panel',
    category: 'Heart Health',
    short_description: 'Measures cholesterol fractions, triglycerides, and hs-CRP wellness markers.',
    description: 'Comprehensive cardiovascular lipid panel including Total Cholesterol, HDL, LDL, VLDL, Triglycerides, and high-sensitivity CRP.',
    parameters_count: 10,
    parameters_list: ['Total Cholesterol', 'HDL Cholesterol', 'LDL Cholesterol', 'Triglycerides', 'TC/HDL Ratio', 'hs-CRP'],
    preparation_info: '10–12 hours fasting recommended.',
    sample_type: 'Blood',
    report_time: '24 Hours',
    mrp: 1200, discount_percent: 35, price: 780, is_popular: 1
  },
  {
    name: 'Thyroid Profile Total (T3, T4, Ultra-Sensitive TSH)',
    slug: 'thyroid-profile-total',
    category: 'Thyroid Tests',
    short_description: 'Evaluates thyroid gland hormone balance for metabolic wellness.',
    description: 'Measures Triiodothyronine (T3), Thyroxine (T4), and Thyroid Stimulating Hormone (TSH) to assist physicians in evaluating thyroid function.',
    parameters_count: 3,
    parameters_list: ['Total T3', 'Total T4', 'Ultra-Sensitive TSH'],
    preparation_info: 'No fasting needed; inform technician of any thyroid medication timing.',
    sample_type: 'Blood',
    report_time: '18 Hours',
    mrp: 700, discount_percent: 36, price: 449, is_popular: 1
  },
  {
    name: 'Vitamin D (25-OH) & Vitamin B12 Combo',
    slug: 'vitamin-d-b12-combo',
    category: 'Vitamin Tests',
    short_description: 'Checks two of the most commonly deficient essential vitamins.',
    description: 'Quantitative serum assessment of 25-Hydroxy Vitamin D and Vitamin B12 levels to support bone, nerve, and energy health evaluations.',
    parameters_count: 2,
    parameters_list: ['25-Hydroxy Vitamin D', 'Vitamin B12 (Cyanocobalamin)'],
    preparation_info: 'No strict fasting required.',
    sample_type: 'Blood',
    report_time: '24 Hours',
    mrp: 1999, discount_percent: 45, price: 1099, is_popular: 1
  },
  {
    name: "Women's Wellness & Anemia Screening",
    slug: 'womens-wellness-anemia-panel',
    category: "Women's Health",
    short_description: 'Includes CBC, Ferritin, Iron, Calcium, Thyroid TSH, and Vitamin D.',
    description: 'Tailored preventive checkup focusing on iron stores, thyroid balance, calcium, and bone-health micronutrients for women.',
    parameters_count: 42,
    parameters_list: ['CBC', 'Serum Iron & TIBC', 'Serum Ferritin', 'Calcium', 'TSH', 'Vitamin D'],
    preparation_info: '8–10 hours fasting preferred (morning sample recommended).',
    sample_type: 'Blood',
    report_time: '24 Hours',
    mrp: 2400, discount_percent: 42, price: 1399, is_popular: 0
  },
  {
    name: "Men's Preventive Health & Fitness Panel",
    slug: 'mens-preventive-health-panel',
    category: "Men's Health",
    short_description: 'Covers Lipid Profile, Liver, Kidney, HbA1c, Vitamin D, and Uric Acid.',
    description: 'Designed for adult men seeking routine metabolic, cardiovascular, and organ-function baseline screening.',
    parameters_count: 54,
    parameters_list: ['Lipid Profile', 'LFT & KFT', 'HbA1c', 'Uric Acid', 'Vitamin D', 'CBC'],
    preparation_info: '10–12 hours fasting required.',
    sample_type: 'Blood',
    report_time: '24 Hours',
    mrp: 2600, discount_percent: 42, price: 1499, is_popular: 0
  }
];

const ARTICLES = [
  {
    title: 'Understanding Generic vs. Branded Medicines: What Patients Should Know',
    slug: 'understanding-generic-vs-branded-medicines',
    category: 'Medicine Safety',
    summary: 'Learn how active pharmaceutical ingredients, bioequivalence standards, and pharmacist verification work together in Indian healthcare.',
    content: `When purchasing medicines in India, you may notice both branded formulations and generic equivalents containing the same active pharmaceutical ingredient (API).\n\nKey facts to keep in mind:\n1. Identical Active Ingredient: Approved generic medicines contain the same active salt, strength, and dosage form as their branded counterparts.\n2. Quality & Regulation: Licensed manufacturers must adhere to Good Manufacturing Practices (GMP) and regulatory quality checks.\n3. Always Consult Before Switching: Never substitute a prescribed medication on your own—especially for narrow-therapeutic-index drugs. Speak with your prescribing physician or a qualified pharmacist before making changes.\n\nEducational Note: Always read the composition printed on the strip and check expiry dates prior to use.`,
    author: 'PILLPOINT Editorial Pharmacy Desk',
    read_time: '4 min read',
    image_url: '/api/assets/article-safety.svg',
    published_at: '2026-11-28'
  },
  {
    title: 'Balanced Hydration: Why Electrolytes Matter Beyond Plain Water',
    slug: 'balanced-hydration-electrolytes-guide',
    category: 'General Wellness',
    summary: 'A practical overview of fluid balance, sodium-potassium ratios, and safe everyday hydration habits during warm weather.',
    content: `Staying hydrated supports circulation, temperature regulation, and everyday energy levels. During hot summers or light exercise, sweat carries away both water and essential electrolytes such as sodium and potassium.\n\nPractical tips:\n• Sip water consistently across the day rather than all at once.\n• During mild fluid loss, WHO-formula Oral Rehydration Salts (ORS) help restore water and salts in an evidence-based ratio.\n• Monitor signs like dark-colored urine or persistent fatigue, and seek medical care promptly if dizziness or high fever occurs.`,
    author: 'Dr. Meera Nair (Editorial Reviewer)',
    read_time: '3 min read',
    image_url: '/api/assets/article-wellness.svg',
    published_at: '2026-11-24'
  },
  {
    title: 'Building a Plate for Steady Energy: Protein, Fiber & Micronutrients',
    slug: 'balanced-plate-protein-fiber-micronutrients',
    category: 'Nutrition',
    summary: 'Simple Indian meal-planning principles using dal, whole grains, vegetables, and healthy fats for sustained daily energy.',
    content: `A balanced everyday meal does not require complicated diets. Combining complex carbohydrates, adequate protein, and dietary fiber helps maintain steady satiety.\n\nTry the quarter-plate visual:\n• Half plate: Seasonal vegetables and leafy greens for fiber and potassium.\n• Quarter plate: Protein sources such as pulses, paneer, curd, eggs, or soy.\n• Quarter plate: Whole grains like rotis, millets, or brown rice.\n\nIf you have specific dietary restrictions or chronic conditions, consult a registered dietitian for individualized guidance.`,
    author: 'PILLPOINT Nutrition Team',
    read_time: '5 min read',
    image_url: '/api/assets/article-nutrition.svg',
    published_at: '2026-11-18'
  },
  {
    title: '30 Minutes of Daily Movement: Joint-Friendly Fitness Habits',
    slug: '30-minutes-daily-movement-habits',
    category: 'Fitness',
    summary: 'How brisk walking, gentle mobility stretches, and posture breaks support cardiovascular and musculoskeletal comfort.',
    content: `Regular moderate physical activity is one of the strongest foundations of preventive health. World Health Organization guidelines recommend at least 150 minutes of moderate aerobic activity per week for adults.\n\nBeginner-friendly ideas:\n• Break sitting time every 45–60 minutes with a 3-minute stretch.\n• Start with 15-minute brisk walks after meals and build up gradually.\n• Add light resistance or bodyweight exercises twice weekly.\n\nCheck with your doctor before starting intense exercise if you have chest discomfort, dizziness, or chronic joint issues.`,
    author: 'PILLPOINT Preventive Care Desk',
    read_time: '4 min read',
    image_url: '/api/assets/article-fitness.svg',
    published_at: '2026-11-10'
  },
  {
    title: 'Why Annual Preventive Health Screenings Matter After Age 30',
    slug: 'annual-preventive-health-screenings-after-30',
    category: 'Preventive Care',
    summary: 'A checklist of routine baseline tests—blood pressure, glucose, lipids, and thyroid—that help spot silent shifts early.',
    content: `Many metabolic changes—such as elevated fasting blood sugar, borderline cholesterol, or mild thyroid shifts—develop quietly without obvious symptoms.\n\nRoutine screenings to discuss with your physician:\n• Blood pressure check at regular clinic visits\n• Fasting blood glucose or HbA1c\n• Lipid profile\n• Complete blood count and basic kidney/liver markers\n\nLab results should always be interpreted by a qualified doctor alongside your personal and family history.`,
    author: 'PILLPOINT Diagnostics Editorial',
    read_time: '4 min read',
    image_url: '/api/assets/article-preventive.svg',
    published_at: '2026-11-04'
  },
  {
    title: 'How to Store Medicines Safely at Home in Humid Climates',
    slug: 'how-to-store-medicines-safely-at-home',
    category: 'Healthy Lifestyle',
    summary: 'Why bathroom cabinets are often too humid for tablets and simple ways to keep your family medicine kit safe.',
    content: `Heat, sunlight, and humidity can degrade active ingredients in tablets, capsules, and diagnostic test strips.\n\nSafe home storage practices:\n• Avoid storing medicines above kitchen stoves or inside steamy bathrooms.\n• Keep tablets in their original blister strips so batch numbers and expiry dates remain visible.\n• Store out of reach and sight of young children.\n• Periodically review your first-aid kit and safely dispose of expired products.`,
    author: 'PILLPOINT Editorial Pharmacy Desk',
    read_time: '3 min read',
    image_url: '/api/assets/article-lifestyle.svg',
    published_at: '2026-10-28'
  },
  {
    title: 'Iron, Calcium & Vitamin D: Key Nutrients Across Women’s Life Stages',
    slug: 'iron-calcium-vitamin-d-womens-health',
    category: "Women's Health",
    summary: 'Understanding why micronutrient needs evolve and how food-first habits pair with doctor-guided testing.',
    content: `Iron, calcium, folate, and vitamin D play vital roles in red blood cell production, energy levels, and long-term bone density.\n\nEvidence-based habits:\n• Pair iron-rich plant foods (spinach, lentils, sesame) with vitamin C sources like lemon or amla to aid absorption.\n• Ensure safe morning sunlight exposure and dairy or fortified foods for calcium and vitamin D.\n• Ask your doctor before starting high-dose supplements—a simple blood test can confirm actual needs.`,
    author: 'PILLPOINT Women’s Wellness Desk',
    read_time: '4 min read',
    image_url: '/api/assets/article-women.svg',
    published_at: '2026-10-20'
  },
  {
    title: 'Fever & Hydration Basics for Parents: When to Call the Pediatrician',
    slug: 'fever-hydration-basics-for-parents',
    category: "Children's Health",
    summary: 'Practical thermometer use, keeping children comfortable, and clear red-flag signs that require prompt medical review.',
    content: `Watching a child develop a fever can be stressful for any parent. Remember that fever itself is often the body’s response to an infection rather than an illness on its own.\n\nHelpful steps:\n• Measure temperature accurately with a clean digital thermometer.\n• Offer frequent small sips of water, milk, or ORS to prevent dehydration.\n• Never give adult medicines or aspirins to children without explicit pediatric dosing advice.\n• Seek immediate medical attention if an infant under 3 months has a fever, or if a child shows breathing difficulty, extreme lethargy, or persistent vomiting.`,
    author: 'PILLPOINT Family Care Editorial',
    read_time: '5 min read',
    image_url: '/api/assets/article-children.svg',
    published_at: '2026-10-14'
  },
  {
    title: 'Home Fall Prevention & Medication Checklists for Senior Citizens',
    slug: 'home-fall-prevention-medication-checklists-seniors',
    category: 'Elderly Care',
    summary: 'Simple lighting, non-slip bathroom adjustments, and pill-organizer habits that help older adults stay independent.',
    content: `Supporting elderly family members at home starts with small environmental improvements and clear medication routines.\n\nChecklist for caregivers:\n• Install grab bars in bathrooms and place non-slip mats near wet areas.\n• Ensure bright night-lights along hallways from bedroom to bathroom.\n• Maintain an updated list of all current medicines, doses, and doctor contacts.\n• Schedule regular vision and blood pressure checkups to minimize dizziness risks.`,
    author: 'PILLPOINT Senior Care Desk',
    read_time: '4 min read',
    image_url: '/api/assets/article-elderly.svg',
    published_at: '2026-10-05'
  }
];

const STORES = [
  {
    name: 'PILLPOINT Flagship Pharmacy – Indiranagar',
    city: 'Bengaluru',
    pincode: '560038',
    address: 'No. 42, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038',
    phone: '+91 80 4120 8801',
    opening_hours: '07:00 AM – 11:00 PM (All Days)',
    services: ['24x7 Prescription Desk', 'Lab Sample Collection', 'BP & Sugar Check', 'Express Pickup'],
    lat: 12.9784, lng: 77.6408
  },
  {
    name: 'PILLPOINT Health Hub – Koramangala',
    city: 'Bengaluru',
    pincode: '560034',
    address: 'Plot 18, 80 Feet Road, 4th Block, Koramangala, Bengaluru, Karnataka 560034',
    phone: '+91 80 4120 8802',
    opening_hours: '08:00 AM – 10:30 PM (All Days)',
    services: ['OTC & Wellness', 'Prescription Verification', 'Senior Care Aids', 'Home Delivery Hub'],
    lat: 12.9352, lng: 77.6245
  },
  {
    name: 'PILLPOINT Care Store – Bandra West',
    city: 'Mumbai',
    pincode: '400050',
    address: 'Shop 5, Hillcrest Arcade, Hill Road, Bandra West, Mumbai, Maharashtra 400050',
    phone: '+91 22 2640 7710',
    opening_hours: '07:30 AM – 11:30 PM (All Days)',
    services: ['Prescription Desk', 'Dermocosmetics', 'Diagnostics Drop-off', 'Express Pickup'],
    lat: 19.0544, lng: 72.8302
  },
  {
    name: 'PILLPOINT Express – Powai',
    city: 'Mumbai',
    pincode: '400076',
    address: 'Ground Floor, Lakeview Plaza, Central Avenue, Powai, Mumbai, Maharashtra 400076',
    phone: '+91 22 2570 7722',
    opening_hours: '08:00 AM – 11:00 PM (All Days)',
    services: ['Prescription Desk', 'Baby & Mother Care', 'Health Devices', 'Lab Collection'],
    lat: 19.1197, lng: 72.9051
  },
  {
    name: 'PILLPOINT MedMart – South Extension II',
    city: 'New Delhi',
    pincode: '110049',
    address: 'E-14, Main Market, South Extension Part II, New Delhi 110049',
    phone: '+91 11 4102 3301',
    opening_hours: '07:00 AM – 11:00 PM (All Days)',
    services: ['Pharmacist Desk', 'Cold-Chain Medicines', 'Lab Sample Collection', 'Express Pickup'],
    lat: 28.5672, lng: 77.2215
  },
  {
    name: 'PILLPOINT Pharmacy – Jubilee Hills',
    city: 'Hyderabad',
    pincode: '500033',
    address: 'Road No. 36, Metro Pillar C1542, Jubilee Hills, Hyderabad, Telangana 500033',
    phone: '+91 40 2355 6601',
    opening_hours: '07:30 AM – 11:00 PM (All Days)',
    services: ['Prescription Desk', 'Diabetes Clinic Corner', 'Home Healthcare', 'Lab Collection'],
    lat: 17.4326, lng: 78.4071
  },
  {
    name: 'PILLPOINT Wellness Store – Adyar',
    city: 'Chennai',
    pincode: '600020',
    address: 'No. 24, LB Road, Adyar, Chennai, Tamil Nadu 600020',
    phone: '+91 44 2442 9901',
    opening_hours: '08:00 AM – 10:30 PM (All Days)',
    services: ['Prescription Verification', 'Orthopedic Supports', 'Vitamins & Nutrition'],
    lat: 13.0012, lng: 80.2565
  },
  {
    name: 'PILLPOINT Care Point – Kothrud',
    city: 'Pune',
    pincode: '411038',
    address: 'Shop 12, Paud Road, Near Karve Statue, Kothrud, Pune, Maharashtra 411038',
    phone: '+91 20 2543 5511',
    opening_hours: '08:00 AM – 10:30 PM (All Days)',
    services: ['Prescription Desk', 'Lab Sample Collection', 'Express Pickup'],
    lat: 18.5074, lng: 73.8077
  }
];

function seedDatabase({ force = false } = {}) {
  initSchema();

  const existingUsers = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
  const existingProducts = db.prepare('SELECT COUNT(*) as count FROM products').get().count;

  if (!force && existingUsers > 0 && existingProducts > 0) {
    return false;
  }

  const runSeed = db.transaction(() => {
    if (force) {
      db.exec(`
        DELETE FROM order_items;
        DELETE FROM orders;
        DELETE FROM lab_bookings;
        DELETE FROM prescriptions;
        DELETE FROM cart_items;
        DELETE FROM wishlist;
        DELETE FROM addresses;
        DELETE FROM notifications;
        DELETE FROM support_tickets;
        DELETE FROM product_reviews;
        DELETE FROM products;
        DELETE FROM categories;
        DELETE FROM lab_tests;
        DELETE FROM articles;
        DELETE FROM stores;
        DELETE FROM users;
      `);
    }

    // 1. Seed Users
    const insertUser = db.prepare(`
      INSERT INTO users (name, email, mobile, password_hash, dob, role)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const customerHash = bcrypt.hashSync('DemoUser@123', 10);
    const adminHash = bcrypt.hashSync('Admin@1234', 10);

    const customerRes = insertUser.run('Aarav Sharma', 'aarav.sharma@pillpoint.demo', '9876543210', customerHash, '1994-05-14', 'customer');
    const adminRes = insertUser.run('Dr. Kavya Menon (Admin)', 'admin@pillpoint.demo', '9999000011', adminHash, '1988-09-20', 'admin');
    const priyaRes = insertUser.run('Priya Nair', 'priya.nair@pillpoint.demo', '9811223344', customerHash, '1991-11-02', 'customer');

    const customerId = customerRes.lastInsertRowid;
    const priyaId = priyaRes.lastInsertRowid;

    // 2. Seed Categories
    const insertCategory = db.prepare(`
      INSERT INTO categories (name, slug, icon, description, sort_order)
      VALUES (?, ?, ?, ?, ?)
    `);
    const categoryMap = {};
    for (const cat of CATEGORIES) {
      const info = insertCategory.run(cat.name, cat.slug, cat.icon, cat.description, cat.sort_order);
      categoryMap[cat.slug] = { id: info.lastInsertRowid, name: cat.name };
    }

    // 3. Seed Products
    const insertProduct = db.prepare(`
      INSERT INTO products (
        name, slug, brand, category_id, category_name, health_condition, product_type,
        short_description, description, key_features, ingredients, usage_info, storage_info,
        manufacturer, mrp, discount_percent, selling_price, stock, rating, review_count,
        image_url, gallery, prescription_required, is_featured, is_offer, offer_label
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const productIds = [];
    for (const p of PRODUCTS) {
      const cat = categoryMap[p.category_slug];
      const sellingPrice = Math.round(p.mrp * (1 - p.discount_percent / 100));
      const imgUrl = `/api/assets/product/${p.slug}.svg`;
      const gallery = JSON.stringify([imgUrl]);

      const info = insertProduct.run(
        p.name, p.slug, p.brand, cat.id, cat.name, p.health_condition, p.product_type,
        p.short_description, p.description, JSON.stringify(p.key_features), p.ingredients,
        p.usage_info, p.storage_info, p.manufacturer, p.mrp, p.discount_percent, sellingPrice,
        p.stock, p.rating, p.review_count, imgUrl, gallery, p.prescription_required,
        p.is_featured, p.is_offer, p.offer_label
      );
      productIds.push({ id: info.lastInsertRowid, name: p.name, brand: p.brand, image_url: imgUrl, sellingPrice, mrp: p.mrp, prescription_required: p.prescription_required });
    }

    // 4. Seed Sample Product Reviews
    const insertReview = db.prepare(`
      INSERT INTO product_reviews (product_id, user_id, author_name, rating, comment)
      VALUES (?, ?, ?, ?, ?)
    `);
    const sampleComments = [
      'Genuine packaging and fresh expiry date. Delivered smoothly on time.',
      'Very convenient ordering experience and sealed box.',
      'Good value with the discount. Always keep this stocked at home.'
    ];
    for (let i = 0; i < Math.min(12, productIds.length); i++) {
      insertReview.run(productIds[i].id, customerId, 'Aarav S.', 5, sampleComments[i % sampleComments.length]);
      insertReview.run(productIds[i].id, priyaId, 'Priya N.', 4, 'Clean delivery and accurate product description.');
    }

    // 5. Seed Addresses
    const insertAddress = db.prepare(`
      INSERT INTO addresses (user_id, full_name, mobile, house_flat, street, city, state, pincode, label, is_default)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertAddress.run(customerId, 'Aarav Sharma', '9876543210', 'Flat 402, Greenview Residency', '12th Main Road, Indiranagar', 'Bengaluru', 'Karnataka', '560038', 'Home', 1);
    insertAddress.run(customerId, 'Aarav Sharma', '9876543210', 'Tower B, 5th Floor, TechPark', 'Outer Ring Road, Bellandur', 'Bengaluru', 'Karnataka', '560103', 'Office', 0);

    // 6. Seed Wishlist & Cart
    db.prepare('INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)').run(customerId, productIds[6].id);
    db.prepare('INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)').run(customerId, productIds[15].id);

    // 7. Seed Sample Order for Tracking Demo
    const addrSnapshot = JSON.stringify({
      full_name: 'Aarav Sharma',
      mobile: '9876543210',
      house_flat: 'Flat 402, Greenview Residency',
      street: '12th Main Road, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038'
    });
    const p1 = productIds[0];
    const p2 = productIds[10];
    const subtotal = p1.mrp * 2 + p2.mrp;
    const total = p1.sellingPrice * 2 + p2.sellingPrice;
    const discountTotal = subtotal - total;

    const orderRes = db.prepare(`
      INSERT INTO orders (
        order_code, user_id, address_snapshot, delivery_method, delivery_charge,
        subtotal, discount_total, total_amount, payment_method, payment_status,
        order_status, estimated_delivery
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'PP-2026-10042', customerId, addrSnapshot, 'Express Delivery', 0,
      subtotal, discountTotal, total, 'UPI', 'Demo Paid', 'Preparing', 'Tomorrow by 6:00 PM'
    );

    const insertOrderItem = db.prepare(`
      INSERT INTO order_items (order_id, product_id, product_name, brand, image_url, quantity, unit_price, mrp, prescription_required)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertOrderItem.run(orderRes.lastInsertRowid, p1.id, p1.name, p1.brand, p1.image_url, 2, p1.sellingPrice, p1.mrp, p1.prescription_required);
    insertOrderItem.run(orderRes.lastInsertRowid, p2.id, p2.name, p2.brand, p2.image_url, 1, p2.sellingPrice, p2.mrp, p2.prescription_required);

    // Second order (Delivered)
    const p3 = productIds[14];
    const order2Res = db.prepare(`
      INSERT INTO orders (
        order_code, user_id, address_snapshot, delivery_method, delivery_charge,
        subtotal, discount_total, total_amount, payment_method, payment_status,
        order_status, estimated_delivery
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'PP-2026-10018', customerId, addrSnapshot, 'Standard Delivery', 0,
      p3.mrp, p3.mrp - p3.sellingPrice, p3.sellingPrice, 'Card', 'Demo Paid', 'Delivered', 'Delivered on 05 Dec 2026'
    );
    insertOrderItem.run(order2Res.lastInsertRowid, p3.id, p3.name, p3.brand, p3.image_url, 1, p3.sellingPrice, p3.mrp, p3.prescription_required);

    // 8. Seed Sample Prescription
    db.prepare(`
      INSERT INTO prescriptions (user_id, file_name, original_name, file_path, mime_type, file_size, patient_name, notes, status, pharmacist_notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      customerId, 'demo-rx-sample.svg', 'dr-rao-prescription-dec.png', '/api/assets/demo-rx.svg',
      'image/svg+xml', 2450, 'Aarav Sharma', 'Monthly checkup wellness refill',
      'Verified', 'Verified by PILLPOINT Pharmacist Desk (Demo).'
    );

    // 9. Seed Lab Tests
    const insertTest = db.prepare(`
      INSERT INTO lab_tests (
        name, slug, category, short_description, description, parameters_count,
        parameters_list, preparation_info, sample_type, report_time, mrp, discount_percent, price, is_popular
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    let firstTestId = null;
    for (const t of LAB_TESTS) {
      const info = insertTest.run(
        t.name, t.slug, t.category, t.short_description, t.description, t.parameters_count,
        JSON.stringify(t.parameters_list), t.preparation_info, t.sample_type, t.report_time,
        t.mrp, t.discount_percent, t.price, t.is_popular
      );
      if (!firstTestId) firstTestId = info.lastInsertRowid;
    }

    // Sample Lab Booking
    db.prepare(`
      INSERT INTO lab_bookings (
        booking_code, user_id, test_id, test_name, booking_date, booking_time,
        patient_name, patient_age, patient_gender, mobile, address, amount, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'PPLAB-2026-4091', customerId, firstTestId, LAB_TESTS[0].name,
      '2026-12-14', '07:00 AM - 08:00 AM', 'Aarav Sharma', 32, 'Male',
      '9876543210', 'Flat 402, Greenview Residency, Indiranagar, Bengaluru 560038',
      LAB_TESTS[0].price, 'Confirmed'
    );

    // 10. Seed Articles
    const insertArticle = db.prepare(`
      INSERT INTO articles (title, slug, category, summary, content, author, read_time, image_url, published_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const a of ARTICLES) {
      insertArticle.run(a.title, a.slug, a.category, a.summary, a.content, a.author, a.read_time, a.image_url, a.published_at);
    }

    // 11. Seed Stores
    const insertStore = db.prepare(`
      INSERT INTO stores (name, city, pincode, address, phone, opening_hours, services, lat, lng)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const s of STORES) {
      insertStore.run(s.name, s.city, s.pincode, s.address, s.phone, s.opening_hours, JSON.stringify(s.services), s.lat, s.lng);
    }

    // 12. Seed Notifications
    const insertNotif = db.prepare(`
      INSERT INTO notifications (user_id, title, message, type, is_read, link)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    insertNotif.run(customerId, 'Order Preparing', 'Your demo order PP-2026-10042 is being packed at PILLPOINT Indiranagar Hub.', 'order', 0, '/track-order?code=PP-2026-10042');
    insertNotif.run(customerId, 'Prescription Verified', 'Your uploaded document dr-rao-prescription-dec.png has been verified.', 'prescription', 0, '/prescriptions');
    insertNotif.run(customerId, 'Winter Wellness Offers', 'Save up to 35% on health devices and immunity essentials this week.', 'promo', 1, '/offers');

    // Admin notification
    insertNotif.run(adminRes.lastInsertRowid, 'Welcome to PILLPOINT Admin', 'Demo store database initialized with 36 products and sample orders.', 'system', 0, '/admin');

    // 13. Seed Sample Support Ticket
    db.prepare(`
      INSERT INTO support_tickets (ticket_code, user_id, name, email, phone, category, subject, message, status, admin_reply)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      'PPTKT-1001', customerId, 'Aarav Sharma', 'aarav.sharma@pillpoint.demo', '9876543210',
      'Delivery', 'Can I reschedule my express delivery slot?',
      'Hi, could my evening slot be delivered after 6 PM?', 'Resolved',
      'Yes! Our rider notes have been updated for post-6 PM delivery.'
    );
  });

  runSeed();
  console.log('PILLPOINT SQLite database seeded successfully.');
  return true;
}

if (require.main === module) {
  seedDatabase({ force: true });
}

module.exports = { seedDatabase };
