import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const StoreDetailCarousel = (props) => {
  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 2560, min: 1024 },
      items: props.superLargeDesktopitems ? props.superLargeDesktopitems : 3.5,
    },
    desktop: {
      breakpoint: { max: 1024, min: 700 },
      items: props.desktopitems ? props.desktopitems : 3,
    },
    tablet: {
      breakpoint: { max: 700, min: 500 },
      items: props.tabletitems ? props.tabletitems : 2,
    },
    mobile: {
      breakpoint: { max: 500, min: 0 },
      items: props.mobileitems ? props.mobileitems : 1,
    },
  };

  return (
    <>
      <div className="Loaction_Slider_Main_Div">
        <Carousel
          responsive={responsive}
          infinite={true}
          arrows={true}
          renderArrowNext={true}
          // autoPlay={true}
          className="py-3"
        >
          {props.data?.map((obj, index) => {
            return (
              <div className="container" style={{ width: "100%" }}>
                <div
                  className="card"
                  // onClick={() => {
                  //   props?.setState(true);
                  // }}
                  style={{ marginLeft: "5%" }}
                >
                  <div className="Loaction_slider_Image_Box">
                    <div
                      style={{
                        position: "absolute",
                        width: "100%",
                        height: "100%",
                        background: " linear-gradient(180deg, rgba(196, 196, 196, 0) 0%, rgba(0, 0, 0, 0.8) 100%)",
                      }}
                    ></div>

                    <img src={obj?.heart} class="card_Heart " alt="..." />
                    <img src={obj?.tag} class="trending_Card_Tags " />

                    <img src={obj?.Cardimg1} class="card-img-top card_Image " alt="..." />

                    <div className="Loaction_slider_Image_Text">
                      <p className="card-text UptoText_White   ">{obj?.upto}</p>
                      <p className="card-text Card_Date ">{obj?.date}</p>
                    </div>
                  </div>

                  <div className="card-body j ">
                    <p className="card-text JunaidJamshaid_Card_Text ">{obj?.JJunaidJamshaid}</p>
                    <div className="d-flex PIA_Card ">
                      <img src={obj?.vectorlocation} alt="..." />

                      <p className="card-text Pia_Text_with_JunaidJamshaid_Card_Text">{obj?.pia}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Carousel>

        <div className="opacity2"></div>
      </div>
    </>
  );
};
export default StoreDetailCarousel;
