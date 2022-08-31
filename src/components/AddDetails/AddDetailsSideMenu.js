import React, { useEffect } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Addetails from '../../components/AddDetails/add_Details_Data';
import Cancel_Icon from '../../assets/CancelIcon.svg';
import API from '../../api';
import Tag from '../../assets/Tag.svg';
import moment from 'moment';
import { useHistory } from 'react-router-dom';

export default function TemporaryDrawer(props) {
  const { setState, state } = props;
  const history = useHistory();
  const Navigtae = (_id) => {
    history.push(`/adddetails/${_id}`);
  };
  console.log('props.addt', props.addDetail);
  // useEffect(() => {
  //   getAddDetailById();
  // }, []);

  // const getAddDetailById = async () => {
  //   await API('get', `/ads/${props?.objId}`).then((res) => {
  //     console.log('wertyuiertyui', res);
  //     setCategoryId(res?.data?.ad?.category?._id);
  //     setAddDetail(res.data.ad);
  //   });
  // };
  const list = (anchor) => (
    <Box sx={{ marginTop: '1px' }} role='presentation'>
      <div className='container-fluid  '>
        <div className='Cancel_Div'>
          <img
            onClick={() => {
              setState(false);
            }}
            className='CancelIcon'
            src={Cancel_Icon}
            alt='...'
          />
        </div>
        <div className='row side_Menuimg'>
          <img src={Addetails[1].sidemenubannerr} alt='...' />
          <img src={Addetails[1].tag} className='trends_Menu' alt='...' />
          <img src={Addetails[1].DistanceImage} className='Side_Menu_Distance_Image' alt='...' />
          <img src={Addetails[1].heart} className='Side_menu_heart_HeartIcons' alt='...' />
        </div>
      </div>
      <div className='Second_Section_Of_Side_Menu  -danger'>
        <div className='container-fluid bdanger  summer_Box'>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(230, 9, 101, 0.1)',
              borderRadius: '10px',
              width: '25%',
              color: '#E60965',
              padding: '1% 1% 1% 2%',
              fontSize: '18px',
            }}
          >
            <img src={Tag}></img>
            <p style={{ margin: '0', marginLeft: '7%', fontWeight: '600' }}>{props?.addDetail?.sale_type?.name}</p>
          </div>
        </div>

        <div className='container-fluid   '>
          <div className='row  '>
            <div className='d-flex justify-content-between  Upto_and_Date '>
              <p className='upto_Text '>{props.addDetail?.sale_description}</p>

              <div className=' d-flex Celender_width' style={{ width: '18%' }}>
                <img className='img-fluid celender  ' src={Addetails[1].summerIcon} alt='' />
                <p className='Summer_Date  '>
                  {`${moment(props?.addDetail?.sale_date?.end_date).format('DD-MMMM')} ${moment(
                    props?.addDetail?.sale_date?.start_date
                  ).format('DD-MMMM')} `}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className='container-fluid   '>
          <div className='row  '>
            <div className='upTo_off_logo_box  box2 d-flex band'>
              <div className='logo1 '>
                <img src={Addetails[1].Jj} className='img-fluid  ' alt='...' />
              </div>
              <div className='Logo_bandName  border-danger w-100'>
                <p className='JunaidJamshaid '>{props.addDetail?.name}</p>

                <div className='d-flex ' style={{ marginLeft: '2%', marginTop: '-4%' }}>
                  <img src={Addetails[1].iconstri} alt='...' />

                  <div
                    style={{
                      textAlign: 'left',
                      marginTop: '2%',
                    }}
                  >
                    <h5 className='clothingText'>{props.addDetail?.category?.name}</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className='Side_Menu_lorem_text'>{props.addDetail?.brand?.about}</p>
        <div className='d-flex justify-content-between PIA_Box '>
          <div className='d-flex'>
            <img src={Addetails[1].Locationicons} className='img-fluid location_Box ' alt='...' />
            <p className='Side_Menu_PIA_text'>
              {props.addDetail?.brand?.stores[0]?.location?.area}
              <p className='Lahore'>{props.addDetail?.brand?.stores[0]?.location?.city}</p>
            </p>
          </div>
          <img
            src={Addetails[1].VEctorarrow}
            className='img-fluid vectorAR'
            alt='...'
            onClick={() => Navigtae(props.addDetail._id)}
          />
        </div>
      </div>

      <p style={{ marginTop: '3%' }}></p>
    </Box>
  );

  return (
    <div>
      {['right'].map((anchor) => (
        <React.Fragment key={anchor}>
          <Drawer className='elisha border border-danger' style={{ width: '50%' }} anchor={anchor} open={state}>
            {list(anchor)}
          </Drawer>
        </React.Fragment>
      ))}
    </div>
  );
}
