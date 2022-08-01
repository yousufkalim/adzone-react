import React from "react";
import StoresPageHeader from "../components/Common/PageHeader";
import Appbar from "../components/Common/Navbars";
import Footer from "../components/Common/Footer";
import StoreSlider from "../components/AddDetails/RelatedStoreSlider";
import { ClothStores } from "../components/AddDetails/RelatedStorData";
import { Restaurants } from "../components/AddDetails/RelatedStorData";
import { Sports } from "../components/AddDetails/RelatedStorData";
import { Cafe } from "../components/AddDetails/RelatedStorData";

export default function Sales() {
  return (
    <>
      <Appbar />
      <StoresPageHeader
        heading="Stores"
        description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text."
      />
      <div style={{ paddingBottom: "10%" }}>
        <StoreSlider data={ClothStores} heading="Cloth’s stores" />
        <StoreSlider data={Restaurants} heading="Restaurants" />
        <StoreSlider data={Sports} heading="Sports" />
        <StoreSlider data={Cafe} heading="Cafe" />
        <StoreSlider data={Cafe} heading="Hotel & Resorts" />
      </div>
      <Footer />
    </>
  );
}
