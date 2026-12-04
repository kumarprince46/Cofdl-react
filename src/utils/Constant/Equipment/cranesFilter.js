/* ------------------------------------------------------------------
   src/utils/constant/cranes/cranesFilter.js
   Static options for the "Filter Cranes" sidebar.
   `defaultOpen: true` = the group is expanded on first load.
------------------------------------------------------------------- */

export const CRANES_FILTER_GROUPS = [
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

export default CRANES_FILTER_GROUPS;