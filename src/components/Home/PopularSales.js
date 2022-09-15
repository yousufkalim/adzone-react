import Popualar_Sales_Cards from "../Common/Popular_Sales/Popular_Sales_Cards";
import { Popular_Sales_Home_Data } from "../Common/Popular_Sales/Popular_Sales_Cards_Data";

function PopularSales(props) {
  const user = JSON.parse(localStorage.getItem("user"));
  console.log("userinttt", user);
  return (
    <div className="popular_Sales_Main">
      {user ? (
        <>
          <h1 className="popular_Sales_Heading">Sales For You</h1>
        </>
      ) : (
        <>
          <h1 className="popular_Sales_Heading">Popular Sales</h1>
        </>
      )}
      <hr className="popular_Sales_Line" />
      <p className="popular_Sales_Description">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry.
        <br />
        Lorem Ipsum has been the industry's standard dummy text.
      </p>
      {console.log("------->", props.interestAdds)}
      {user ? (
        <>
          <Popualar_Sales_Cards
            data={
              user?.interest?.brands.length === 0 &&
              user?.interest?.categories.length === 0
                ? props.getTrendingAds
                : props.interestAdds
            }
            setState={props.setState}
            getAddDetailById={props.getAddDetailById}
          />
        </>
      ) : (
        <>
          <Popualar_Sales_Cards
            data={props.getTrendingAds}
            setState={props.setState}
            getAddDetailById={props.getAddDetailById}
          />
        </>
      )}
    </div>
  );
}
export default PopularSales;
