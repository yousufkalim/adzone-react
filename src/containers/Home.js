// Init
import React from "react";

// Importing Components
import Header from "../components/Home/Header";
import Navbars from "../components/common/Navbars";
import Carts from "../components/Home/Carts";
import PopularSales from "../components/Home/PopularSales";
import PopularStore from "../components/Home/PopularStore";
import Footer from "../components/common/Footer";


// Home Component
export default function Home() {
  return (
    <div>
      <Navbars />
      <Header />
      <Carts />
      <PopularSales />
      <PopularStore />
      <Footer footerAdd/>
    </div>
  );
}
