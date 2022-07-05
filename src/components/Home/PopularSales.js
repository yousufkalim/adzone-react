import LoopIcon from '@mui/icons-material/Loop';
import Popualar_Sales_Home from '../common/Popular Sales/Popular_Sales_Home'

function PopularSales () {
    return (
            <div className='popular_Sales_Main'>
                <h1 className='popular_Sales_Heading'>Popular Sales</h1>
                <hr className='popular_Sales_Line' />
                <p classsName='popular_Sales_Desc'>Lorem Ipsum is simply dummy text of the
                    printing and typesetting industry.<br />
                    Lorem Ipsum has been the industry's standard dummy text.</p>
                     <div>
                    <Popualar_Sales_Home />
                        </div>  
                    <div className='load_More_Sales'>
                        <LoopIcon className='load_More_Sales_Icon' />&nbsp;&nbsp;
                        <a href='#'>Load More</a>
                        </div>
                        </div>

                        )
                    }
export default PopularSales;