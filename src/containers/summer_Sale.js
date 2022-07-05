// Init
import React from "react";

// Importing Components
import Appbar from "../components/common/Navbars";
import Sale from "../components/summer_Sale/Sale";
import Footer from "../components/common/Footer";

// Home Component
function summer_Sale() {
  return (
    <div>
      <Appbar />
      <Sale />
      <Footer />
    </div>
  );
}
export default summer_Sale;
