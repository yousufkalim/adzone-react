import React from 'react'
import Popularcard from '../../../containers/Common/Popular Sales/Popularsalecarddata'
function Popular_sale_card() {
  return (
    <>
      <div className='container-fluid  '>
        <div className='row'>
          <div className='col-1'></div>
          <div className='col-10 '>
            <div className='loctioncardsediting '>
              {Popularcard.map((obj, index) => {
                return <>
                  <div >
                    <div class="card" style={{
                      width: '220px',
                      height: '290px',
                      marginTop: '12%'

                    }}>
                      <img src={obj.heart} class="cardheart" alt="..." />
                      <img src={obj.Cardimg1} class="card-img-top" alt="..." />

                      <p className="card-text upptoo" style={{ marginLeft: '3%' }}>{obj.upto}</p>
                      <p className="card-text datee" style={{ marginLeft: '3%' }}>{obj.date}</p>




                      <div className="card-body j">
                        <p className="card-text" style={{ marginTop: '-1%', fontSize: '19px' }}>{obj.JJunaidJamshaid}</p>
                        <div className='d-flex ppiaa'>
                          <img src={obj.vectorlocation} class="" alt="..." />
                          <p className="card-text" style={{ marginLeft: '3%' }}>{obj.pia}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </>


              })}
            </div>
          </div>
          <div className='col-1'></div>

        </div>
      </div>
    </>
  )
}

export default Popular_sale_card