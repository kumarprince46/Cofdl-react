/* ======================================================================
   constants.js — single source of truth for all static data

   Everything that is "content" rather than "logic" lives here:
   routes, nav menus, copy, labels, image paths, demo / placeholder data.
   Components import what they need from this file and only render it.

   Sections
     1. Helpers
     2. Routes
     3. Site / brand
     4. Header
     5. Footer
     6. Home page
     7. Equipment page
     8. Cranes page
     9. Stub page titles
   ====================================================================== */

import {
  FiGlobe,
  FiGrid,
  FiUsers,
  FiCpu,
  FiBookOpen,
  FiMapPin,
  FiHardDrive,
  FiActivity,
  FiSettings,
  FiBriefcase,
  FiFileText,
  FiAnchor,
  FiLayers,
  FiBarChart2,
  FiPackage,
  FiMaximize2,
  FiBox,
} from "react-icons/fi";
import { LuLayers, LuScale, LuFactory, LuShieldCheck } from "react-icons/lu";

/* ----------------------------------------------------------------------
   1. Helpers
---------------------------------------------------------------------- */

// Placeholder image URL. Replace with real images / API data later.
const placeholderImg = (w, h, bg, fg, text) =>
  `https://placehold.co/${w}x${h}/${bg}/${fg}?text=${encodeURIComponent(text)}`;

/* ----------------------------------------------------------------------
   2. Routes
---------------------------------------------------------------------- */

export const ROUTES = {
  home: "/",

  // Equipment
  equipment: "/equipment",
  equipmentConstruction: "/equipment/construction",
  equipmentCranes: "/equipment/cranes",
  equipmentMedical: "/equipment/medical",
  equipmentIndustrial: "/equipment/industrial",
  equipmentCompare: "/equipment/compare",
  equipmentAll: "/equipment/all",

  // Industries
  industries: "/industries",
  industriesConstruction: "/industries/construction",
  industriesMedical: "/industries/medical",
  industriesIndustrial: "/industries/industrial",

  // Manufacturers
  manufacturers: "/manufacturers",
  manufacturersAll: "/manufacturers/all",
  manufacturersTop: "/manufacturers/top",
  manufacturersDirectory: "/manufacturers/directory",

  // Insights
  insights: "/insights",
  insightsArticles: "/insights/articles",
  insightsReports: "/insights/reports",
  insightsGuides: "/insights/guides",

  // About
  about: "/about",
  aboutTeam: "/about/team",
  aboutContact: "/about/contact",

  // ── Linked from the UI but NOT defined as a <Route> in App.js yet ──
  partner: "/partner",
  listCompany: "/list-company",
  requestQuote: "/request-quote",
  customerLogin: "/customer/login",
  quote: "/quote",
  buyingGuides: "/buying-guides",
  comparisons: "/comparisons",
  contact: "/contact",
  privacyPolicy: "/privacy-policy",
  terms: "/terms",
  disclaimer: "/disclaimer",
};

/* ----------------------------------------------------------------------
   3. Site / brand
---------------------------------------------------------------------- */

export const SITE = {
  name: "COFDL",
  tagline: "CENTER OF DIGITAL LANGUAGE",
};

/* ----------------------------------------------------------------------
   4. Header
---------------------------------------------------------------------- */

export const HEADER = {
  topBarText: "Global Equipment Intelligence & Sourcing Platform",
  languageIcon: "🌐",
  language: "English",
  topBarLinks: [
    { label: "Partner with Us", to: ROUTES.partner },
    { label: "List Your Company", to: ROUTES.listCompany },
  ],
  loginLabel: "Login",
  loginMenu: [
    { label: "Customer Login", to: ROUTES.customerLogin },
    { label: "Admin Login", to: "/admin/login" },
    { label: "Super Admin Login", to: "/admin/login?role=super" },
  ],
  cta: { label: "Request a Quote", to: ROUTES.requestQuote },
  searchLabel: "Search",
  toggleLabel: "Toggle navigation",
};

// Items with `children` render as dropdowns; `dividerBefore` draws a line above an item.
export const NAV_ITEMS = [
  { label: "Home", to: ROUTES.home, end: true },
  {
    label: "Equipment",
    children: [
      { label: "Equipments", to: ROUTES.equipment },
      { label: "Construction Equipment", to: ROUTES.equipmentConstruction },
      { label: "Cranes", to: ROUTES.equipmentCranes },
      { label: "Medical Equipment", to: ROUTES.equipmentMedical },
      { label: "Industrial Equipment", to: ROUTES.equipmentIndustrial },
      { label: "Compare Equipment", to: ROUTES.equipmentCompare, dividerBefore: true },
    ],
  },
  {
    label: "Industries",
    children: [
      { label: "Construction", to: ROUTES.industriesConstruction },
      { label: "Medical & Healthcare", to: ROUTES.industriesMedical },
      { label: "Industrial & Manufacturing", to: ROUTES.industriesIndustrial },
    ],
  },
  {
    label: "Manufacturers",
    children: [
      { label: "All Manufacturers", to: ROUTES.manufacturersAll },
      { label: "Top Brands", to: ROUTES.manufacturersTop },
      { label: "Manufacturer Directory", to: ROUTES.manufacturersDirectory },
    ],
  },
  {
    label: "Insights",
    children: [
      { label: "Articles", to: ROUTES.insightsArticles },
      { label: "Industry Reports", to: ROUTES.insightsReports },
      { label: "Buyer Guides", to: ROUTES.insightsGuides },
    ],
  },
  {
    label: "About",
    children: [
      { label: "About COFDL", to: ROUTES.about },
      { label: "Our Team", to: ROUTES.aboutTeam },
      { label: "Contact Us", to: ROUTES.aboutContact },
    ],
  },
];

/* ----------------------------------------------------------------------
   5. Footer
---------------------------------------------------------------------- */

export const FOOTER = {
  // Demo logo (placeholder). Replace with your real logo.
  logo: "https://placehold.co/220x60/0F1E3D/E8A824?text=COFDL+LOGO",
  logoAlt: "COFDL - Center of Digital Language",
  homeLabel: "COFDL home",
  description:
    "A global platform for equipment intelligence, comparison and sourcing across multiple industries.",
  columns: [
    {
      title: "Quick Links",
      links: [
        { label: "Home", href: ROUTES.home },
        { label: "Equipment", href: ROUTES.equipment },
        { label: "Industries", href: ROUTES.industries },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Buying Guides", href: ROUTES.buyingGuides },
        { label: "Comparisons", href: ROUTES.comparisons },
        { label: "Industry Insights", href: ROUTES.insights },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About COFDL", href: ROUTES.about },
        { label: "Partner with Us", href: ROUTES.partner },
        { label: "Contact Us", href: ROUTES.contact },
      ],
    },
  ],
  subscribe: {
    heading: "Subscribe to Our Updates",
    placeholder: "Enter your email address",
    inputLabel: "Email address",
    buttonLabel: "Subscribe",
    successMessage: "Thanks for subscribing!",
  },
  // Rendered as: © {current year} {copyright}
  copyright: "COFDL – Center of Digital Language. All Rights Reserved.",
  legalLinks: [
    { label: "Privacy Policy", href: ROUTES.privacyPolicy },
    { label: "Terms & Conditions", href: ROUTES.terms },
    { label: "Disclaimer", href: ROUTES.disclaimer },
  ],
};

/* ----------------------------------------------------------------------
   6. Home page
---------------------------------------------------------------------- */

/* ── Hero banner ── */
export const HOME_HERO = {
  image: "/Banner/hero-banner-excavator.jpg",
  imageAlt: "Heavy construction equipment on site",
  subtitle: "COFDL – CENTER OF DIGITAL LANGUAGE",
  title: {
    line1: "Discover, Compare &",
    line2: "Source",
    highlight: "Global Equipment",
  },
  description:
    "A trusted knowledge and business platform for Construction, Medical and Industrial equipment.",
  primaryCta: { label: "Explore Equipment", to: ROUTES.equipment },
  secondaryCta: { label: "Request a Quote", to: ROUTES.requestQuote },
  // `lines` are joined with a <br /> when rendered
  features: [
    { id: 1, icon: <FiGlobe size={20} />, lines: ["Global", "Manufacturers"] },
    { id: 2, icon: <FiGrid size={20} />, lines: ["Detailed", "Comparisons"] },
    { id: 3, icon: <FiUsers size={20} />, lines: ["Business", "Connections"] },
  ],
};

/* ── Explore Our Industries (3 equipment segments) ── */
export const EQUIPMENT_SECTION = {
  label: "EXPLORE OUR INDUSTRIES",
  title: "Three Key Equipment Segments, One Trusted Platform",
  description:
    "Research, compare and connect with global manufacturers and suppliers across major industries.",
  cards: [
    {
      id: 1,
      icon: <FiHardDrive size={22} />,
      title: "Equipment",
      image: "/EquipmentCard/hero-banner-excavator.jpg",
      description:
        "Construction and heavy machinery, with in-depth specifications, comparisons and sourcing support.",
      link: ROUTES.equipmentConstruction,
      linkText: "Explore Equipment",
    },
    {
      id: 2,
      icon: <FiActivity size={22} />,
      title: "Medical",
      image: "/EquipmentCard/hero-banner-excavator copy.jpg",
      description:
        "Hospital, diagnostic and laboratory equipment, with product insights and manufacturer information.",
      link: ROUTES.equipmentMedical,
      linkText: "Explore Medical",
    },
    {
      id: 3,
      icon: <FiSettings size={22} />,
      title: "Industrial",
      image: "/EquipmentCard/hero-banner-excavator copy 2.jpg",
      description:
        "Manufacturing, CNC and industrial equipment, with technical details and supplier connections.",
      link: ROUTES.equipmentIndustrial,
      linkText: "Explore Industrial",
    },
  ],
};

/* ── Global Equipment Intelligence Hub (stats band) ── */
export const GLOBAL_HUB = {
  image: "/Global Equpment/hero-banner-excavator.jpg",
  imageAlt: "Global equipment background",
  title: "A Global Equipment Intelligence Hub",
  description:
    "Bringing products, manufacturers and buyers together through trusted information and industry insights.",
  // `value` is the number the counter animates up to over `duration` ms
  stats: [
    { id: "manufacturers", icon: <FiGlobe size={24} />, value: 500, duration: 2000, suffix: "+", label: "Global Manufacturers" },
    { id: "models", icon: <FiCpu size={24} />, value: 2000, duration: 2500, suffix: "+", label: "Equipment Models" },
    { id: "insights", icon: <FiBookOpen size={24} />, value: 1000, duration: 2200, suffix: "+", label: "Expert Insights" },
    { id: "countries", icon: <FiMapPin size={24} />, value: 50, duration: 1800, suffix: "+", label: "Countries" },
  ],
};

/* ── Featured Categories carousel ── */
export const FEATURED_CATEGORIES = {
  title: "Featured Categories",
  viewAll: { label: "View All Categories", to: ROUTES.equipment },
  scrollLeftLabel: "Scroll left",
  scrollRightLabel: "Scroll right",
  autoScrollSpeed: 1, // px per frame
  scrollStep: 220, // px moved by the arrow buttons
  touchResumeDelay: 2500, // ms before auto-scroll restarts after a touch
  items: [
    { id: 1, name: "Excavators", image: "/FeactureCard/hero-banner-excavator.jpg", link: ROUTES.equipmentConstruction },
    { id: 2, name: "Loaders", image: "/FeactureCard/hero-banner-excavator copy.jpg", link: ROUTES.equipmentConstruction },
    { id: 3, name: "Bulldozers", image: "/FeactureCard/hero-banner-excavator copy 2.jpg", link: ROUTES.equipmentConstruction },
    { id: 4, name: "Cranes", image: "/FeactureCard/hero-banner-excavator copy 3.jpg", link: ROUTES.equipmentConstruction },
    { id: 5, name: "Attachments", image: "/FeactureCard/hero-banner-excavator copy 4.jpg", link: ROUTES.equipmentConstruction },
    { id: 6, name: "Diagnostic Equipment", image: "/FeactureCard/hero-banner-excavator copy 5.jpg", link: ROUTES.equipmentMedical },
    { id: 7, name: "CNC Machinery", image: "/FeactureCard/hero-banner-excavator copy 6.jpg", link: ROUTES.equipmentIndustrial },
    { id: 8, name: "Forklifts", image: "/FeactureCard/hero-banner-excavator copy 7.jpg", link: ROUTES.equipmentIndustrial },
    { id: 9, name: "Compactors", image: "/FeactureCard/hero-banner-excavator copy 8.jpg", link: ROUTES.equipmentConstruction },
    { id: 10, name: "Generators", image: "/FeactureCard/hero-banner-excavator copy 9.jpg", link: ROUTES.equipmentIndustrial },
    { id: 11, name: "Pumps", image: "/FeactureCard/hero-banner-excavator copy 10.jpg", link: ROUTES.equipmentIndustrial },
  ],
};

/* ── For Businesses section ── */
export const BUSINESS_SECTION = {
  // Demo image (placeholder). Replace with your real image.
  image: "https://placehold.co/900x600/1B2A4A/FFFFFF?text=Demo+Image",
  imageAlt: "Two site engineers reviewing equipment",
  eyebrow: "For Businesses",
  title: "Connect with a Global Audience",
  text: "Showcase your products, reach qualified buyers and grow your business with COFDL.",
  ctaLabel: "Partner with COFDL",
  ctaHref: ROUTES.partner,
  points: [
    { id: 1, icon: <FiBriefcase />, label: "List Your Company" },
    { id: 2, icon: <FiUsers />, label: "Become a Partner" },
    { id: 3, icon: <FiFileText />, label: "Receive Buyer Enquiries" },
  ],
};

/* ----------------------------------------------------------------------
   7. Equipment page
---------------------------------------------------------------------- */

// All images below are DEMO placeholders (placehold.co) — swap each `image`
// for your real file. Recommended sizes are noted next to each one.
// Icon size is set in CSS (font-size), so the icons carry no size prop here.
export const EQUIPMENT_PAGE = {
  breadcrumbLabel: "Breadcrumb",
  breadcrumbs: [
    { label: "Home", href: ROUTES.home },
    { label: "Equipment" },
  ],
  title: "Equipment",
  description:
    "Explore construction and heavy equipment, compare models, view specifications, and connect with global manufacturers.",
  // Hero background, ~1920 × 520. Decorative (dark gradient is laid over it).
  heroImage: placeholderImg(1920, 520, "2A3F6A", "41588A", "Equipment Banner Demo Image"),

  search: {
    label: "Search equipment",
    placeholder: "Search equipment, model or brand...",
    button: "Search",
  },

  features: [
    { id: 1, icon: <LuLayers />, title: "Wide Equipment Range", text: "Construction, material handling & more" },
    { id: 2, icon: <LuScale />, title: "Compare Models", text: "Specifications, performance & features" },
    { id: 3, icon: <LuFactory />, title: "Global Manufacturers", text: "Top brands and verified suppliers" },
    { id: 4, icon: <LuShieldCheck />, title: "Trusted Information", text: "Accurate, up-to-date and unbiased" },
  ],

  categoriesTitle: "Explore Equipment Categories",
  cardCta: "View Models",
  // Category card images, ~640 × 340 (landscape, shown at about 1.85 : 1).
  // Only Cranes has its own page so far; the rest point to the parent
  // Construction Equipment route until their pages exist.
  categories: [
    {
      id: 1,
      title: "Excavators",
      description: "Hydraulic excavators for construction, mining and earthmoving.",
      image: placeholderImg(640, 340, "2A3F6A", "FFFFFF", "Excavators Demo Image"),
      imageAlt: "Yellow hydraulic excavator digging on a work site",
      link: ROUTES.equipmentConstruction,
    },
    {
      id: 2,
      title: "Loaders",
      description: "Wheel and skid steer loaders for material handling and site operations.",
      image: placeholderImg(640, 340, "2A3F6A", "FFFFFF", "Loaders Demo Image"),
      imageAlt: "Yellow wheel loader with its bucket lowered",
      link: ROUTES.equipmentConstruction,
    },
    {
      id: 3,
      title: "Bulldozers",
      description: "High-performance bulldozers for land development and heavy work.",
      image: placeholderImg(640, 340, "2A3F6A", "FFFFFF", "Bulldozers Demo Image"),
      imageAlt: "Yellow crawler bulldozer with its blade raised",
      link: ROUTES.equipmentConstruction,
    },
    {
      id: 4,
      title: "Cranes",
      description: "Mobile, crawler and tower cranes for construction and industrial use.",
      image: placeholderImg(640, 340, "2A3F6A", "FFFFFF", "Cranes Demo Image"),
      imageAlt: "Mobile crane with its boom extended",
      link: ROUTES.equipmentCranes,
    },
    {
      id: 5,
      title: "Attachments",
      description: "Buckets, breakers, grapples and more to enhance machine productivity.",
      image: placeholderImg(640, 340, "2A3F6A", "FFFFFF", "Attachments Demo Image"),
      imageAlt: "Heavy-duty excavator bucket attachment",
      link: ROUTES.equipmentConstruction,
    },
  ],

  // "Compare Equipment" call-to-action banner
  compare: {
    icon: <LuScale />,
    title: "Compare Equipment",
    description:
      "Evaluate up to 3 models side-by-side with detailed specifications, performance data and key features.",
    // Wide strip shown on the right of the banner, ~1200 × 220. Decorative.
    image: placeholderImg(1200, 220, "2A3F6A", "41588A", "Compare Banner Demo Image"),
    cta: { label: "Compare Now", to: ROUTES.equipmentCompare },
  },
};

/* ----------------------------------------------------------------------
   8. Cranes page
---------------------------------------------------------------------- */

/* ── Banner + page chrome ── */
export const CRANES_PAGE = {
  title: "Cranes",
  description:
    "Explore a wide range of cranes including mobile, crawler, tower and rough terrain cranes. Compare specifications, features and manufacturers to find the right lifting solution for your project.",
  icon: <FiAnchor />,
  // Demo image (placeholder). Replace with your real image.
  image: "https://placehold.co/1100x460/2A3F6A/FFFFFF?text=Crane+Demo+Image",
  imageAlt: "Mobile crane on a construction site",
  // last item = current page (no href)
  breadcrumbs: [
    { label: "Home", href: ROUTES.home },
    { label: "Equipment", href: ROUTES.equipment },
    { label: "Cranes" },
  ],
  features: [
    { id: 1, icon: <FiLayers />, label: "Global Brands" },
    { id: 2, icon: <FiBarChart2 />, label: "Compare Models" },
    { id: 3, icon: <FiSettings />, label: "Detailed Specifications" },
  ],
  // Mobile / tablet button that shows & hides the filter panel
  showFiltersLabel: "Show Filters",
  hideFiltersLabel: "Hide Filters",
  breadcrumbLabel: "Breadcrumb",
};

/* ── Filter sidebar ── */
// Demo filter data — replace with your real options / counts (API).
// `defaultOpen: true` = the group is expanded on first load.
export const CRANE_FILTER_GROUPS = [
  {
    id: "type",
    title: "Crane Type",
    defaultOpen: true,
    options: [
      { value: "mobile", label: "Mobile Crane", count: 24 },
      { value: "crawler", label: "Crawler Crane", count: 14 },
      { value: "tower", label: "Tower Crane", count: 12 },
      { value: "rough-terrain", label: "Rough Terrain Crane", count: 10 },
      { value: "all-terrain", label: "All Terrain Crane", count: 8 },
    ],
  },
  {
    id: "capacity",
    title: "Lifting Capacity",
    defaultOpen: true,
    options: [
      { value: "up-to-50", label: "Up to 50 ton", count: 15 },
      { value: "50-100", label: "50 – 100 ton", count: 18 },
      { value: "100-300", label: "100 – 300 ton", count: 20 },
      { value: "above-300", label: "Above 300 ton", count: 5 },
    ],
  },
  {
    id: "manufacturer",
    title: "Manufacturer",
    options: [
      { value: "liebherr", label: "Liebherr", count: 14 },
      { value: "tadano", label: "Tadano", count: 11 },
      { value: "manitowoc", label: "Manitowoc", count: 9 },
      { value: "xcmg", label: "XCMG", count: 12 },
      { value: "sany", label: "SANY", count: 8 },
      { value: "zoomlion", label: "Zoomlion", count: 4 },
    ],
  },
  {
    id: "boom",
    title: "Boom Length",
    options: [
      { value: "up-to-30", label: "Up to 30 m", count: 10 },
      { value: "30-50", label: "30 – 50 m", count: 22 },
      { value: "50-80", label: "50 – 80 m", count: 17 },
      { value: "above-80", label: "Above 80 m", count: 9 },
    ],
  },
  {
    id: "application",
    title: "Application",
    options: [
      { value: "construction", label: "Construction", count: 30 },
      { value: "infrastructure", label: "Infrastructure", count: 14 },
      { value: "mining", label: "Mining", count: 7 },
      { value: "energy", label: "Energy & Wind", count: 7 },
    ],
  },
];

export const CRANE_FILTER = {
  title: "Filter Cranes",
  ariaLabel: "Filter cranes",
  applyLabel: "Apply Filters",
  resetLabel: "Reset",
};

/* ── Listing (search, toolbar, empty state) ── */
export const CRANE_SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "name", label: "Name (A–Z)" },
  { value: "capacity", label: "Lifting Capacity" },
];

export const CRANE_LISTING = {
  totalResults: 58,
  ariaLabel: "Crane results",
  searchLabel: "Search cranes",
  searchPlaceholder: "Search cranes by model, manufacturer or specification...",
  searchButton: "Search",
  // e.g. "Showing 1 – 6 of 58 Cranes"
  countText: (shown, total) =>
    `Showing ${shown ? `1 – ${shown}` : "0"} of ${total} Cranes`,
  sortLabel: "Sort by:",
  layoutLabel: "Change layout",
  gridViewLabel: "Grid view",
  listViewLabel: "List view",
  emptyMessage:
    "No cranes match your search. Try a different model, manufacturer or specification.",
};

/* ── Crane cards ── */
export const CRANE_CARD = {
  quoteLabel: "Get a Quote",
  detailsLabel: "View Details",
};

// Icon for each spec `type` used in crane.specs
export const CRANE_SPEC_ICONS = {
  capacity: <FiPackage />,
  boom: <FiMaximize2 />,
  power: <FiCpu />,
  weight: <FiBox />,
};

/* ── Demo crane data (replace with your API) ── */
const craneImg = (text) => placeholderImg(600, 400, "2A3F6A", "FFFFFF", text);
const brandImg = (text) => placeholderImg(160, 36, "FFFFFF", "1B2A4A", text);

const BASE_CRANES = [
  {
    slug: "liebherr-ltm-1160-5-2",
    brand: "Liebherr",
    brandLogo: brandImg("LIEBHERR"),
    name: "Liebherr LTM 1160-5.2",
    type: "All Terrain Crane",
    image: craneImg("Crane Demo Image"),
    capacityTon: 160,
    specs: [
      { type: "capacity", label: "Max Lifting Capacity", value: "160 ton" },
      { type: "boom", label: "Max Boom Length", value: "62 m" },
      { type: "power", label: "Engine Power", value: "400 kW (544 HP)" },
      { type: "weight", label: "Operating Weight", value: "60,000 kg" },
    ],
  },
  {
    slug: "tadano-atf-100-4-1",
    brand: "Tadano",
    brandLogo: brandImg("TADANO"),
    name: "Tadano ATF 100-4.1",
    type: "All Terrain Crane",
    image: craneImg("Crane Demo Image"),
    capacityTon: 100,
    specs: [
      { type: "capacity", label: "Max Lifting Capacity", value: "100 ton" },
      { type: "boom", label: "Max Boom Length", value: "51.2 m" },
      { type: "power", label: "Engine Power", value: "300 kW (408 HP)" },
      { type: "weight", label: "Operating Weight", value: "48,000 kg" },
    ],
  },
  {
    slug: "manitowoc-18000",
    brand: "Manitowoc",
    brandLogo: brandImg("MANITOWOC"),
    name: "Manitowoc 18000",
    type: "Crawler Crane",
    image: craneImg("Crane Demo Image"),
    capacityTon: 825,
    specs: [
      { type: "capacity", label: "Max Lifting Capacity", value: "825 ton" },
      { type: "boom", label: "Main Boom Length", value: "up to 138 m" },
      { type: "power", label: "Engine Power", value: "563 kW (755 HP)" },
      { type: "weight", label: "Operating Weight", value: "167,000 kg" },
    ],
  },
  {
    slug: "xcmg-rt100e",
    brand: "XCMG",
    brandLogo: brandImg("XCMG"),
    name: "XCMG RT100E",
    type: "Rough Terrain Crane",
    image: craneImg("Crane Demo Image"),
    capacityTon: 100,
    specs: [
      { type: "capacity", label: "Max Lifting Capacity", value: "100 ton" },
      { type: "boom", label: "Max Boom Length", value: "47.5 m" },
      { type: "power", label: "Engine Power", value: "247 kW (336 HP)" },
      { type: "weight", label: "Operating Weight", value: "47,000 kg" },
    ],
  },
];

// 6 demo cards (the 4 above repeated)
export const DEMO_CRANES = Array.from({ length: 6 }, (_, i) => {
  const base = BASE_CRANES[i % BASE_CRANES.length];
  return {
    ...base,
    id: i + 1,
    quoteHref: ROUTES.quote,
    detailsHref: `${ROUTES.equipmentCranes}/${base.slug}`,
  };
});

/* ----------------------------------------------------------------------
   9. Stub page titles (placeholder pages that only show a heading)
---------------------------------------------------------------------- */

export const PAGE_TITLES = {
  // About
  about: "About COFDL",
  ourTeam: "Our Team",
  contactUs: "Contact Us",
  // Equipment
  constructionEquipment: "Construction Equipment",
  medicalEquipment: "Medical Equipment",
  industrialEquipment: "Industrial Equipment",
  compareEquipment: "Compare Equipment",
  // Industries
  industries: "Industries",
  construction: "Construction",
  medicalHealthcare: "Medical & Healthcare",
  industrialManufacturing: "Industrial & Manufacturing",
  // Manufacturers
  manufacturers: "Manufacturers",
  allManufacturers: "All Manufacturers",
  topBrands: "Top Brands",
  manufacturerDirectory: "Manufacturer Directory",
  // Insights
  insights: "Insights",
  articles: "Articles",
  industryReports: "Industry Reports",
  buyerGuides: "Buyer Guides",
};