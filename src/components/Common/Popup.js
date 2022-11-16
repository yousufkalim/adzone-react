import * as React from 'react';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import API from '../../api';
import { Button } from '@mui/material';
import { useHistory } from 'react-router-dom';
import Data from '../../utils/Data.json';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '35%',
  bgcolor: '#FFFFFF',
  boxShadow: 24,
  borderRadius: '10px',
  p: 4
};

export default function BasicModal({
  city,
  address,
  setAddress,
  setCity,
  allAddresses,
  setAllAddresses,
  handleSubmit,
  handleGetAddress,
  handleAddressChange,
  handleGetAddress2
}) {
  const [open, setOpen] = React.useState(false);

  const userInfo = localStorage.getItem('user');

  const user = JSON.parse(userInfo);

  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const history = useHistory();
  const handleAddAddress = async () => {
    const { area, lat, lng } = address;
    const data = { area, lat, lng, city: city };
    await API('put', `/users/addAddress/${user?._id}`, { address: data })
      .then(res => {
        setCity('');
        setAddress({
          area: '',
          lat: '',
          lng: ''
        });
        setAllAddresses([]);
        setOpen(false);
        // window.reload();
        history.go(0);
        // handleGetAddress2();
      })
      .catch(err => {
        console.log('err', err);
      });
  };

  return (
    <div>
      <button onClick={handleOpen}>+ Add New Address</button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description">
        <Box className="popupBox" sx={style}>
          <div className="addressDescrBox">
            <div className="addressDescr">
              <Typography id="modal-modal-title">
                <p className="address_heading">
                  Add <span>Address</span>
                </p>
              </Typography>
              <p className="descr">Enter your address</p>
            </div>
          </div>

          <div className="allForms">
            <form>
              <div class="form-group_" style={{ marginBottom: '2%' }}>
                {/* <input
                  type="text"
                  class="form-control"
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  value={city}
                  onChange={e => handleGetAddress(e)}
                  getOptionLabel={Data => Data.name}
                  placeholder="Lahore. Pakistan"
                /> */}
                <Autocomplete
                  style={{ width: '100%' }}
                  id="combo-box-demo"
                  options={Data}
                  getOptionLabel={Data => Data.name}
                  onInputChange={(e, value) => handleGetAddress(value)}
                  freeSolo
                  renderInput={params => <TextField {...params} label="Lahore. Pakistan" />}
                />
              </div>
            </form>

            <Autocomplete
              id="combo-box-demo"
              options={allAddresses}
              value={address?.area}
              onInputChange={(event, newInputValue) => {
                handleAddressChange(newInputValue);
              }}
              getOptionLabel={option => option?.area}
              renderInput={params => <TextField {...params} label="Address" variant="outlined" />}
            />
          </div>

          <div className="addDiscard">
            <Button className="popupButtons discard" variant="outlined" onClick={handleClose}>
              Discard
            </Button>
            <Button
              className="popupButtons add"
              variant="contained"
              onClick={() => handleAddAddress()}>
              Add
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}
