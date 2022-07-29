// Init
import React from "react";

// Importing Components
import Appbar from "../components/common/Navbars";
import Footer from "../components/common/Footer";
import Favorite_Store_Header from "../components/favorite_Store/Favorite_Store_Header";
import Popualar_Store_Cards from "../components/common/Popular store/Popular_Store_Cards";
import { Favorite_Stores_Data } from "../components/common/Popular store/Popular_Store_Cards_Data";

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
