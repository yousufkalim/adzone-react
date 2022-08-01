import React from 'react';
import PopularStoreCards from '../Common/Popular_store/Popular_Store_Cards';
import {
    Popular_Store_Home_Data
} from '../Common/Popular_store/Popular_Store_Cards_Data';

function PopularStore() {
    return (
        <>
            <div className='popular_Store_Main'>
                <h1 className='popular_Store_Heading'>Popular Stores</h1>
                <hr className='popular_Store_Line' />
                <p className='popular_Store_Desc'>Lorem Ipsum is simply dummy text of the
                    printing and typesetting industry.<br />
                    Lorem Ipsum has been the industry's standard dummy text.</p>
                <div>
                    <PopularStoreCards data={Popular_Store_Home_Data} />
                </div>
            </div>
        </>
    )
}

export default PopularStore;