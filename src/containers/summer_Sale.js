// Init
import React from "react";
// Importing Components
import Appbar from "../components/common/Navbars";
import Footer from "../components/common/Footer";
import Popular_Sales_Cards from "../components/common/Popular Sales/Popular_Sales_Cards";
import Sale_Header from "../components/summer_Sale/sale_Header";
import { Summer_Sale_Data } from "../components/common/Popular Sales/Popular_Sales_Cards_Data";

// Home Component
function summer_Sale() {
  return (
    <div>
      <Appbar />
      <Sale_Header />
      <div className="cardsPaddingCss">
        <Popular_Sales_Cards data={Summer_Sale_Data} />
      </div>
      <Footer />
    </div>
  );
}
export default summer_Sale;
