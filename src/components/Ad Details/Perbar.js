import React from 'react'
import Addetsilddata from "./add_Details_Data"

const Perbar = () => {
  return (
    <>
      {/* ----------------Pre_Navbar-------------------- */}
      <div className='container-fluid   '>
        <div className='row '>
          <div className='col-1'></div>
          <div className='col pt-4 pre_bar  '>
            <div className='pre_bar_Items   '>


              {/* -------------------Items------------------- */}

              <p style={{ fontWeight: '500' }}>{Addetsilddata[0].Home}</p>
              <img className='mb-3 ' style={{ marginLeft: '1%' }} src={Addetsilddata[0].vectorimage}></img>

              <p style={{ fontWeight: '500', marginLeft: '2%' }}>{Addetsilddata[0].TrendingAds}</p>
              <img className='mb-3' style={{ marginLeft: '1%' }} src={Addetsilddata[0].vectorimage}></img>

              <p style={{ fontWeight: '500', marginLeft: '2%' }}>{Addetsilddata[0].AdsDetails}</p>
              <img className='mb-3' style={{ marginLeft: '1%' }} src={Addetsilddata[0].vectorimage}></img>

              <p style={{ fontWeight: '500', marginLeft: '2%' }}>{Addetsilddata[0].FiveStarPrintedEmbroideredLawn}</p>
            </div>

          </div>


        </div>
      </div>



    </>
  )
}

export default Perbar