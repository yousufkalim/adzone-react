import React from 'react';
import LoopIcon from '@mui/icons-material/Loop';
import Popular_Store_Home from '../common/Popular store/Popular_Store_Home';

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
                        <Popular_Store_Home />
                    </div>
                <div className='load_More_Store'>
                    <LoopIcon className='load_More_Store_Icon' />&nbsp;&nbsp;
                    <a href='#'>Load More</a>
                </div>
            </div>
        </>
    )
}

export default PopularStore;