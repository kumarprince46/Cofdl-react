/* ------------------------------------------------------------------
   src/utils/constant/cranes/cranesBanner.js
   Static content for the Cranes banner.
   `icon` values are keys — the page maps them to the real icons.
------------------------------------------------------------------- */

// Demo image (placeholder). Replace with your real image, e.g.:
// import craneImage from "../../../assets/images/cranes-banner.jpg";
// ...and use `image: craneImage` below.
const DEMO_BANNER_IMAGE =
    "https://placehold.co/1100x460/2A3F6A/FFFFFF?text=Crane+Demo+Image";

export const CRANES_BANNER = {
    title: "Cranes",
    description:
        "Explore a wide range of cranes including mobile, crawler, tower and rough terrain cranes. Compare specifications, features and manufacturers to find the right lifting solution for your project.",
    icon: "anchor",
    image: DEMO_BANNER_IMAGE,
    imageAlt: "Mobile crane on a construction site",
    breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Equipment", href: "/equipment" },
        { label: "Cranes" }, // last item = current page (no href)
    ],
    features: [
        { id: 1, icon: "layers", label: "Global Brands" },
        { id: 2, icon: "compare", label: "Compare Models" },
        { id: 3, icon: "settings", label: "Detailed Specifications" },
    ],
};

export default CRANES_BANNER;