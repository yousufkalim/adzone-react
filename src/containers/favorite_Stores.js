// Init
import React from "react";

// Importing Components
import Appbar from "../components/Common/Navbars";
import Footer from "../components/Common/Footer";
import Favorite_Store_Header from "../components/favorite_Store/Favorite_Store_Header";
import Popualar_Store_Cards from "../components/Common/Popular_store/Popular_Store_Cards";
import { Favorite_Stores_Data } from "../components/Common/Popular_store/Popular_Store_Cards_Data";

// Home Component
function favorite_Stores() {
  return (
    <div>
      <Appbar />
      <Favorite_Store_Header />
      <div className="cardsPaddingCss">
        <Popualar_Store_Cards data={Favorite_Stores_Data} />
      </div>
      <Footer />
    </div>
  );
}
export default favorite_Stores;
