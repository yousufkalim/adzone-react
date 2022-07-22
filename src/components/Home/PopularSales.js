import Popualar_Sales_Cards from '../common/Popular Sales/Popular_Sales_Cards';
import {Popular_Sales_Home_Data} from "../common/Popular Sales/Popular_Sales_Cards_Data";

function PopularSales () {
    return (
            <div className='popular_Sales_Main'>
                <h1 className='popular_Sales_Heading'>Popular Sales</h1>
                <hr className='popular_Sales_Line' />
                <p classsName='popular_Sales_Desc'>Lorem Ipsum is simply dummy text of the
                    printing and typesetting industry.<br />
                    Lorem Ipsum has been the industry's standard dummy text.</p>
                     <div>
                    <Popualar_Sales_Cards data={Popular_Sales_Home_Data} />
                        </div>  
                        </div>

                        )
                    }
export default PopularSales;