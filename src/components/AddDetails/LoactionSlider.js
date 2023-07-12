import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import hearticon from '../../assets/Hearticon.svg';
import Vectorlocation from '../../assets/Vectorlocation.svg';
import picture from '../../assets/chooseInterest/Picture.svg';

import moment from 'moment';
import { mediaUrl } from '../../config';
import { useHistory } from 'react-router-dom';

const Sliderlocation = props => {
  const ref = React.useRef();

  const history = useHistory();
  const Navigate = _id => {
    history.push(`/adddetails/${_id}`);
    window.location.reload();
  };

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 2560, min: 1024 },
      items: 6
    },
    desktop: {
      breakpoint: { max: 1024, min: 700 },
      items: 3
    },
    tablet: {
      breakpoint: { max: 700, min: 500 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 500, min: 0 },
      items: 1
    }
  };

  return (
    <>
      <div className="container-fluid mt-5 p-0">
        <div className="row">
          <div className="p-0">
            <p className="you_May">You may also like</p>
          </div>
        </div>
      </div>
      <div className="add_adrs_div">
        <div className="Loaction_Slider_Main_Div3">
          <div className="opacity"></div>
          {props?.data?.length > 0 && (
            <Carousel
              responsive={responsive}
              infinite={true}
              arrows={true}
              renderArrowNext={true}
              // autoPlay={true}
              className="py-3">
              {props?.data?.map(obj => (
                <div
                  className="container Location_sliderMoving_div  "
                  onClick={() => Navigate(obj?._id)}>
                  <div className="card ">
                    <div className="Loaction_slider_Image_Box">
                      <div
                        style={{
                          position: 'absolute',
                          width: '100%',
                          height: '100%',
                          background:
                            ' linear-gradient(180deg, rgba(196, 196, 196, 0) 0%, rgba(0, 0, 0, 0.8) 100%)'
                        }}></div>
                      <img src={hearticon} class="card_Heart " alt="..." />
                      <img src={obj.tag} class="trending_Card_Tags " />
                      <img
                        class="card-img-top card_Image"
                        // src={mediaUrl + obj?.picture}
                        src={obj?.picture ? mediaUrl + obj?.picture : picture}
                      />
                      <div className="Loaction_slider_Image_Text">
                        <p className="card-text UptoText_White">{obj.sale_description}</p>
                        <p className="card-text Card_Date ">{`${moment(
                          obj?.sale_date.start_date
                        ).format('DD')}- ${moment(obj?.sale_date.end_date).format('DD MMMM')} `}</p>
                      </div>
                    </div>

                    <div className="card-body j ">
                      <p className="card-text JunaidJamshaid_Card_Text ">{obj?.brand?.name}</p>
                      <div className="d-flex PIA_Card ">
                        <img src={Vectorlocation} alt="..." />

                        <p className="card-text Pia_Text_with_JunaidJamshaid_Card_Text">
                          {obj?.brand?.stores[0]?.location?.area}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Carousel>
          )}

          <div className="opacity2"></div>
        </div>
      </div>
    </>
  );
};
export default Sliderlocation;
