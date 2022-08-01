// Init
import React from "react";

// Importing Components
import Appbar from "../components/Common/Navbars";
import Footer from "../components/Common/Footer";
import Favorite_Sale_Header from "../components/favorite_Sale/Favorite_Sale_Header";
import Popular_Sales_Cards from "../components/Common/Popular_Sales/Popular_Sales_Cards";
import { Favorite_Sale_Data } from "../components/Common/Popular_Sales/Popular_Sales_Cards_Data";

// Home Component
function favorite_Sales() {
  return (
    <div>
      <Appbar />
      <Favorite_Sale_Header />
      <div className="cardsPaddingCss">
        <Popular_Sales_Cards data={Favorite_Sale_Data} />
      </div>
      <Footer />
    </div>
  );
}
export default favorite_Sales;
