import React from "react";
import { FiAnchor } from "react-icons/fi";
import Cranes from "./Cranes";
import { ROUTES } from "../../constants";
import { placeholderImage } from "utils/catalog";

const MedicalEquipment = () => (
  <Cranes
    category="medical-equipment"
    noun="Items"
    title="Medical Equipment"
    description="Medical and healthcare equipment from trusted manufacturers. Compare models and request a quote."
    icon={<FiAnchor />}
    image={placeholderImage("Medical Equipment", 1100, 460)}
    imageAlt="Medical Equipment"
    breadcrumbs={[
      { label: "Home", href: ROUTES.home },
      { label: "Equipment", href: ROUTES.equipment },
      { label: "Medical Equipment" },
    ]}
  />
);

export default MedicalEquipment;
