// Init
import React from "react";
import LoadMore from "../components/common/LoadMore";

// Importing Components
import Appbar from "../components/common/Navbars";
import Footer from "../components/common/Footer";
import Popular_Sales_Home from "../components/common/Popular Sales/Popular_Sales_Home";
import Sale_Header from "../components/summer_Sale/sale_Header";

// Home Component
function summer_Sale() {
  return (
    <div>
      <Appbar />
      <Sale_Header />
      <Popular_Sales_Home />
      <Footer />
    </div>
  );
}
export default summer_Sale;
