import React from 'react';
import Popularcard from '../Popular_Sales/PopularsaleCardData';
const Popular_sale_card = () => {
  return (
    <>
      <div className="container-fluid ">
        <div className="row ">
          <div className="col ">
            <div className="loctioncardsediting ">
              {Popularcard.map((obj, index) => {
                return (
                  <>
                    <div>
                      <div
                        class="card "
                        style={{
                          width: '220px',
                          height: '290px',
                          marginTop: '10%'
                        }}>
                        <img src={obj.heart} className="Home_Card_Heart" alt="..." />
                        <img src={obj.Cardimg1} class="card-img-top" alt="..." />
                        <div
                          style={{
                            position: 'absolute',
                            width: '100%',
                            height: '74%',
                            background:
                              ' linear-gradient(180deg, rgba(196, 196, 196, 0) 0%, rgba(0, 0, 0, 0.8) 100%)'
                          }}></div>
                        <div className="Card_Image_Text" style={{}}>
                          <p className="card-text UptoText_White">{obj.upto}</p>
                          <p className="card-text Card_Date ">{obj.date}</p>
                        </div>

                        <div className="card-body j ">
                          <p className="card-text JunaidJamshaid_Card_Text ">
                            {obj.JJunaidJamshaid}
                          </p>
                          <div className="d-flex PIA_Card ">
                            <img src={obj.vectorlocation} alt="..." />

                            <p className="card-text Pia_Text_with_JunaidJamshaid_Card_Text">
                              {obj.pia}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Popular_sale_card;
