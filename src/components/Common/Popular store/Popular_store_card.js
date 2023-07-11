import React from 'react';
import PopularStores from './Popularstorecarddata';
import picture from '../../assets/chooseInterest/Picture.svg';
import { mediaUrl } from '../../config';

function Popular_store_card() {
  return (
    <>
      <div className="container-fluid border">
        <div className="row border">
          <div className="col-1"></div>
          <div className="col-10">
            <div className="loctioncardsediting ">
              {PopularStores.map((obj, index) => {
                return (
                  <>
                    <div
                      class="card"
                      style={{
                        width: '380px',
                        height: '300px',
                        marginTop: '3%'
                      }}>
                      <div>
                        <img src={obj.heart} class="cardheart" alt="..." />
                        <img
                          // src={obj.storeimage}
                          src={obj?.storeimage ? mediaUrl + obj?.storeimage : picture}
                          class="card-img-top"
                          alt="..."
                        />
                      </div>

                      <div
                        class="card-body "
                        style={{
                          marginTop: '2%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}>
                        <div className="d-flex ">
                          <img src={obj.bandlogo} alt="..." />
                        </div>
                        <div style={{ width: '70%' }}>
                          <p class="card-text" className="bandnam">
                            {obj.bandname}
                          </p>
                          <div
                            style={{ display: 'flex', alignItems: 'center' }}
                            className="d-flex locattioon">
                            <img
                              src={obj.locationicongrey}
                              style={{ marginRight: '2%' }}
                              class="locimg"
                              alt="..."
                            />
                            <p class="card-text g1market">{obj.G1MarketJoharTown}</p>
                          </div>
                        </div>
                        <div className="d-flex justify-content-between">
                          <img
                            src={obj.pinkarrow}
                            style={{ width: '100%', marginTop: '78%' }}
                            alt="..."
                          />
                        </div>
                      </div>
                    </div>
                  </>
                );
              })}
            </div>
          </div>
          <div className="col-1"></div>
        </div>
      </div>
    </>
  );
}

export default Popular_store_card;
