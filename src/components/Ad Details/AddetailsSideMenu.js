import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import Addetails from "../../components/Ad Details/addetailsdata"
import LoactionSlider from "../../components/Ad Details/LoactionSlider"

export default function TemporaryDrawer(props) {
  const {setState,state}=props

  

  const list = (anchor) => (
    <Box

      sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 830 }}
      role="presentation"
      onClick={()=>setState(true)}
    >
     

      <div className='container-fluid '>
        <div className='row = sidemenuimg'>
              <img src={Addetails[1].sidemenubannerr} className="sidemenubanner" alt="..."/>
              <img src={Addetails[1].tag} className="trendsmenu" alt="..."/>
      </div>
      </div>

        <div className='container-fluid b-danger sammerbox'>
        <div className='row  '>
              <img src={Addetails[1].summer} className="img-fluid sammermenu" alt="..."/>
      </div> 
      </div>

      <div className='container-fluid  -danger '>
        <div className='row  '>
          <div className='d-flex justify-content-between'>
        <p className='uptotextt'>{Addetails[1].upto}</p>
        <div>
        <img src={Addetails[1].summerIcon} className="img-fluid celender " style={{marginLeft:'-35%',marginTop:'18%'}} alt="..."/>
        <p className='summerdatee'>{Addetails[1].summerdate}</p>
        </div>
        </div>
      </div> 
      </div>

      <div className='container-fluid  -danger'>
        <div className='row  '>
        <div className='d-flex'>
        <img src={Addetails[1].Jj} className="img-fluid " alt="..."/>
        <p className='JunaidJamshaidd'>{Addetails[1].J_junaid}</p>
        </div>

        <div className='d-flex clothingdiv  -danger'>
         
         <img src={Addetails[1].iconstri} className="img-fluid iconsstr " alt="..."/>
         <p className='clothing  -danger'>{Addetails[1].Clothing}</p>
         </div>

      </div> 
      </div>
      <p className='loremsummerr '>{Addetails[1].para2}</p>
      <div className='d-flex justify-content-between piaboxx '>
        <div className='d-flex'>
        <img src={Addetails[1].Locationicons} className="img-fluid locationbox " alt="..."/>
        <p className='piaa'>{Addetails[1].PIARoadJoharTownLahore} <p style={{ fontWeight:'600'}}>Lahore</p></p>
       
        </div>
        <img src={Addetails[1].VEctorarrow} className="img-fluid vectorAR" alt="..."/>

        </div>
        <p style={{marginTop:'3%'}}></p>
    </Box>
  );

  return (
    <div>
      {console.log(state,"state")}
      {[ 'right'].map((anchor) => (
        <React.Fragment key={anchor}>
          <Drawer
            anchor={anchor}
            open={state}
            onClose={()=>setState(false)}
          >
            {list(anchor)}
          </Drawer>
        </React.Fragment>
      ))}
    </div>
  );
}
   