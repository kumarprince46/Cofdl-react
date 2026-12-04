import React from "react";
import { FiAnchor } from "react-icons/fi";
import Cranes from "./Cranes";
import { ROUTES } from "../../constants";
import { placeholderImage } from "utils/catalog";

const AllEquipment = () => (
  <Cranes
    category={null}
    noun="Items"
    title="All Equipment"
    description="Browse everything in the COFDL catalogue."
    icon={<FiAnchor />}
    image={placeholderImage("All Equipment", 1100, 460)}
    imageAlt="All Equipment"
    breadcrumbs={[
      { label: "Home", href: ROUTES.home },
      { label: "Equipment", href: ROUTES.equipment },
      { label: "All Equipment" },
    ]}
  />
);

export default AllEquipment;
