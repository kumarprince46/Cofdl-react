import React from "react";
import { FiAnchor } from "react-icons/fi";
import Cranes from "./Cranes";
import { ROUTES } from "../../constants";
import { placeholderImage } from "utils/catalog";

const ConstructionEquipment = () => (
  <Cranes
    category="construction-equipment"
    noun="Items"
    title="Construction Equipment"
    description="Excavators, loaders, bulldozers and more. Compare specifications and manufacturers, then request a quote."
    icon={<FiAnchor />}
    image={placeholderImage("Construction Equipment", 1100, 460)}
    imageAlt="Construction Equipment"
    breadcrumbs={[
      { label: "Home", href: ROUTES.home },
      { label: "Equipment", href: ROUTES.equipment },
      { label: "Construction Equipment" },
    ]}
  />
);

export default ConstructionEquipment;
