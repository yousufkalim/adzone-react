// Init
import React from "react";

// Importing Components
import Appbar from "../components/common/Navbars";
import Footer from "../components/common/Footer";
import Favorite_Store_Header from "../components/favorite_Store/Favorite_Store_Header";
import Popualar_Store_Home from "../components/common/Popular store/Popular_Store_Home";

// Home Component
function favorite_Stores() {
  return (
    <div>
      <Appbar />
      <Favorite_Store_Header />
      <Popualar_Store_Home />
      <Footer />
    </div>
  );
}
export default favorite_Stores;
