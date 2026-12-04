import React from "react";
import { FiAnchor } from "react-icons/fi";
import Cranes from "./Cranes";
import { ROUTES } from "../../constants";
import { placeholderImage } from "utils/catalog";

const IndustrialEquipment = () => (
  <Cranes
    category="industrial-equipment"
    noun="Items"
    title="Industrial Equipment"
    description="CNC machinery and industrial equipment. Compare specifications and request a quote."
    icon={<FiAnchor />}
    image={placeholderImage("Industrial Equipment", 1100, 460)}
    imageAlt="Industrial Equipment"
    breadcrumbs={[
      { label: "Home", href: ROUTES.home },
      { label: "Equipment", href: ROUTES.equipment },
      { label: "Industrial Equipment" },
    ]}
  />
);

export default IndustrialEquipment;
