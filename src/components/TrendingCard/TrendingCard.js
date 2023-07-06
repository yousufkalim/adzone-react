// Init
import React from 'react';
// Importing Components
import Appbar from '../Common/Navbars';
import Footer from '..//Common/Footer';
import PopularSalesCards from '../Common/Popular_Sales/Popular_Sales_Cards';
import Trending_Header from '../TrendingCard/TrendingHeader';
import { Summer_Sale_Data } from '../Common/Popular_Sales/Popular_Sales_Cards_Data';
// Home Component
function TrendingCard() {
  return (
    <div>
      <Appbar />
      <Trending_Header />
      <div className="cardsPaddingCss storMargin">
        <PopularSalesCards data={Summer_Sale_Data} />
      </div>
      <Footer />
    </div>
  );
}
export default TrendingCard;
