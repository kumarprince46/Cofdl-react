/* ------------------------------------------------------------------
   src/utils/constant/cranes/cranesList.js
   Static crane cards data.

   Demo images (placeholders). To use your own images, import them:
     import liebherrImg from "../../../assets/images/liebherr-ltm-1160.jpg";
     import liebherrLogo from "../../../assets/images/brands/liebherr.png";
   ...then use `image: liebherrImg` and `brandLogo: liebherrLogo`.

   spec.type must be one of: "capacity" | "boom" | "power" | "weight"
   (the card picks the icon from it).
------------------------------------------------------------------- */

const placeholder = (w, h, bg, fg, text) =>
    `https://placehold.co/${w}x${h}/${bg}/${fg}?text=${encodeURIComponent(text)}`;
const craneImg = (text) => placeholder(600, 400, "2A3F6A", "FFFFFF", text);
const brandImg = (text) => placeholder(160, 36, "FFFFFF", "1B2A4A", text);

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

// Total number of cranes shown in "Showing 1 – 12 of 58 Cranes"
export const TOTAL_CRANES = 58;

//6 demo cards (the 4 above repeated) — replace with your real list
export const CRANES = Array.from({ length: 6 }, (_, i) => {
    const base = BASE_CRANES[i % BASE_CRANES.length];
    return {
        ...base,
        id: i + 1, // must be unique
        quoteHref: "/quote",
        detailsHref: `/equipment/cranes/${base.slug}`,
    };
});

export default CRANES;