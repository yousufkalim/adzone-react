import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Addetails from "./add_Details_Data"

export default function TemporaryDrawer(props) {
  const { setState, state } = props



  const list = (anchor) => (
    <Box

      sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 830 }}
      role="presentation"
      onClick={() => setState(true)}
    >


      <div className='container-fluid '>
        <div className='row  side_Menuimg '>
          <img src={Addetails[1].sidemenubannerr} alt="..." />
          <img src={Addetails[1].tag} className="trends_Menu" alt="..." />
        </div>
      </div>

      <div className='container-fluid bdanger summer_Box'>
        <div className='row  '>
          <img src={Addetails[1].summer} className="img-fluid summer_Menu " alt="..." />
        </div>
      </div>

      <div className='container-fluid '>
        <div className='row  '>
          <div className='d-flex justify-content-between'>
            <p className='upto_Text'>{Addetails[1].upto}</p>
            <div>
              <img src={Addetails[1].summerIcon} className="img-fluid celender " style={{ marginLeft: '-35%', marginTop: '18%' }} alt="..." />
              <p className='Summer_Date'>{Addetails[1].summerdate}</p>
            </div>
          </div>
        </div>
      </div>

      <div className='container-fluid '>
        <div className='row  '>
          <div className='d-flex'>
            <img src={Addetails[1].Jj} className="img-fluid " alt="..." />
            <p className='JunaidJamshaidd'>{Addetails[1].J_junaid}</p>
          </div>

          <div className='d-flex Clothing_Div'>

            <img src={Addetails[1].iconstri} className="img-fluid Side_Menu_Clothing_Icon " alt="..." />
            <p className='clothing '>{Addetails[1].Clothing}</p>
          </div>

        </div>
      </div>
      <p className='Side_Menu_lorem_text '>{Addetails[1].para2}</p>
      <div className='d-flex justify-content-between PIA_Box '>
        <div className='d-flex'>
          <img src={Addetails[1].Locationicons} className="img-fluid location_Box " alt="..." />
          <p className='Side_Menu_PIA_text'>{Addetails[1].PIARoadJoharTownLahore}
            <p className='Lahore'>Lahore</p>
          </p>

        </div>
        <img src={Addetails[1].VEctorarrow} className="img-fluid vectorAR" alt="..." />

      </div>
      <p style={{ marginTop: '3%' }}></p>
    </Box >
  );

  return (
    <div>
      {console.log(state, "state")}
      {['right'].map((anchor) => (
        <React.Fragment key={anchor}>
          <Drawer
            anchor={anchor}
            open={state}
            onClose={() => setState(false)}
          >
            {list(anchor)}
          </Drawer>
        </React.Fragment>
      ))}
    </div>
  );
}
