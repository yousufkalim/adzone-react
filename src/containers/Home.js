// Init
import React from "react";

// Importing Components
import Header from "../components/Header";
import Navbars from "../components/common/Navbars";
import Carts from "../components/Carts";
import PopularSales from "../components/PopularSales";
import PopularStore from "../components/PopularStore";
import AppAdd from "../components/AppAdd";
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
      <AppAdd />
      <Footer />
    </div>
  );
}
