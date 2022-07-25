import React from 'react'
import FavoriteStoreData from "../Favorite_Store/FavoriteStoreData"
const Favorite_Store_Cards = () => {
    return (
        <div className='container '>
            <div className='row '>

                <div className='col-12'>
                    <div className='loctioncardsediting '>

                        {FavoriteStoreData.map((obj, index) => {
                            return <>
                                <div class="card"
                                    style={{
                                        width: '380px',
                                        height: '300px',
                                        marginTop: '3%'
                                    }}>
                                    <div>

                                        <img src={obj.heart} class="Home_Card_Heart_popular_store" alt="..." />
                                        <img src={obj.storeimage} class="card-img-top" alt="..." />
                                    </div>



                                    <div class="card-body " style={{ marginTop: '2%', display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                        {/* <div style={{display:"flex",alignItems:"center"}}> */}
                                        <div className='d-flex '>
                                            <img src={obj.bandlogo} alt="..." />
                                        </div>
                                        <div style={{ width: "70%" }}>
                                            <p
                                                class="card-text"
                                                className='bandnam'
                                            >{obj.bandname}</p>
                                            <div
                                                style={{ display: "flex", alignItems: 'center' }}
                                                className='d-flex locattioon'
                                            >
                                                <img src={obj.locationicongrey}
                                                    style={{ marginRight: "2%" }}
                                                    class="locimg"
                                                    alt="..." />
                                                <p
                                                    class="card-text g1market"
                                                >{obj.G1MarketJoharTown}</p>
                                            </div>
                                        </div>
                                        {/* </div> */}
                                        <div className='d-flex justify-content-between'>



                                            <img src={obj.pinkarrow}
                                                // class="pinkk" 
                                                style={{ width: "100%", marginTop: '78%' }}
                                                alt="..." />
                                        </div>



                                    </div>
                                </div>
                            </>
                        })}


                    </div>
                </div>



            </div>
        </div>
    )
}

export default Favorite_Store_Cards