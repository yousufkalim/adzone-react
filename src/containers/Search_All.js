import Navbar from "../components/common/Navbars";
import Vector from "../assets/Vectorarrow.svg";
import StoreDetailCarousel from "../components/StoreDetails/StoreDetailCarousel";
import { SalesCardData } from "../components/AddDetails/LocationCardData";
import StoreSlider from "../components/AddDetails/RelatedStoreSlider";
import { ClothStores } from "../components/AddDetails/RelatedStorData";

const Search_All = () => {
  return (
    <>
      <Navbar />
      <div style={{ paddingLeft: "9%" }}>
        <div style={{padding: "6% 3% 0 1.5%"}} className="headingSales">
          <p className="sales">Sales</p>
          <div className="seeAllVector">
            <p className="seeAll">See All</p>
            <img className="arrow" src={Vector} />
          </div>
        </div>

        <StoreDetailCarousel data={SalesCardData} superLargeDesktopitems={6} />

          <div style={{padding: "2% 3% 0 1.5%"}} className="headingSales">
            <p className="sales">Stores</p>
            <div className="seeAllVector ">
              <p className="seeAll ">See All</p>
              <img className="arrow" src={Vector} />
            </div>
          </div>
          <div className="searchAllSlider">
            <StoreSlider data={ClothStores} />
          </div>
      </div>
    </>
  );
};
export default Search_All;
