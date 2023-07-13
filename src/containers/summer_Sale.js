// Init
import React from 'react';
// Importing Components
import Appbar from '../components/CommonComponents/Navbars';
import Footer from '../components/CommonComponents/Footer';
import PopularSalesCards from '../components/CommonComponents/Popular_Sales/Popular_Sales_Cards';
import Sale_Header from '../components/summer_Sale/sale_Header';
import { Summer_Sale_Data } from '../components/CommonComponents/Popular_Sales/Popular_Sales_Cards_Data';
// Home Component
function summer_Sale() {
  return (
    <div>
      <Appbar />
      <Sale_Header />
      <div className="cardsPaddingCss storMargin">
        <PopularSalesCards data={Summer_Sale_Data} />
      </div>
      <Footer />
    </div>
  );
}
export default summer_Sale;
