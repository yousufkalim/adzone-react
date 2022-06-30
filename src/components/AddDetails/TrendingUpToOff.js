import React from 'react'
import Perbar from './add_Details_Data';
function TrendingUpToOff() {
  return (
    <>
      <div className='container-fluid mt-3  '>
        <div className='row '>
          <div className='col-1 '></div>

          {/* ---------TRENDING PICTURE AND TAG--------------- */}
          <div className='col-lx-5 col-lg-5 col-md-12 col-sm-12 col-12  '>
            <div className='Banner_Main_Image '>
              <img src={Perbar[1].trendingimg} className="img-fluid w-100 h-100 banner_Image" alt="..." />
              <img src={Perbar[1].tag} className="img-fluid tag_Img " alt="..." />
            </div>
          </div>
          {/* ------------------------------------------------------- */}


          {/* ---------------SUMMER SALES AND DETAILS---------------- */}
          <div className='col-lx-6 col-lg-6 col-md-12 col-sm-12 col-12   '>

            <img src={Perbar[1].summer} className="img-fluid mb-4 summer_tag_Sale " alt="..." />

            <p className='upto_50'>{Perbar[1].upto}</p>
            {/* ---------------------------------------------------- */}
            <div className='calender'>
              <div className='calender' >
                <img src={Perbar[1].summerIcon} className="img-fluid " alt="..." />
                <p className='summer_Date'>{Perbar[1].summerdate}</p>
              </div>
              <div className='calender' >
                <img src={Perbar[1].Vectorfull} className="img-fluid vectorArroww " alt="..." />
                <p className='summer_Date'>{Perbar[1].two_km}</p>
              </div>
            </div>
            {/* ----------------------------------------------------- */}


            {/* <div className=' band d-flex border'>
              <div className="logo border border-danger">
                <img src={Perbar[1].Jj} className="img-fluid  border" alt="..." />
              </div>




              <div class=" border" style={{
                marginTop: '2%', display: "flex", alignItems: "center"
              }}>
                <div className='d-flex '>
                  
                  < img src={Perbar[1].iconstri} style={{ width: '90%', marginTop: '-10%' }} alt="..." />

                  <div style={{ width: "85%", textAlign: "left" }}>
                    <h5 className='clothingText'>{Perbar[1].Clothing}</h5>
                  </div>
                </div> */}




            {/* </div>
        </div> */}

            <div className="upTo_off_logo_box  d-flex band">
              <div className="logo ">
                <img src={Perbar[1].Jj} className="img-fluid  " alt="..." />
              </div>
              <div className="Logo_bandName -danger w-100" >
                <p className='JunaidJamshaid '>{Perbar[1].J_junaid}</p>

                <div className='d-flex ' style={{ marginLeft: "2%", marginTop: '-4%' }}>

                  < img src={Perbar[1].iconstri} alt="..." />

                  < div style={{
                    textAlign: "left", marginTop: '2%'
                  }}>
                    <h5 className='clothingText'>{Perbar[1].Clothing}</h5>
                  </div>
                </div>


              </div>

            </div>







            <p className='lorem_Text_in_Summer_sale'>{Perbar[1].para}</p>
            <div className='d-flex justify-content-between PIA_box '>
              <div className='d-flex'>
                <img src={Perbar[1].Locationicons} className="img-fluid " alt="..." />
                <p className='PIA_Text'>{Perbar[1].PIARoadJoharTownLahore} <p style={{ fontWeight: '600' }}>Lahore</p></p>

              </div>
              <img src={Perbar[1].VEctorarrow} className="img-fluid vector_Arrow_pink  " alt="..." />

            </div>


          </div>

        </div>
      </div >
    </>
  )
}

export default TrendingUpToOff;