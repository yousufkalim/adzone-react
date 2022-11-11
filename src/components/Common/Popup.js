import * as React from 'react';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import API from '../../api';
import { Button } from '@mui/material';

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
  handleAddressChange
}) {
  const [open, setOpen] = React.useState(false);
  const [showLocaiton, setLocation] = useState();

  const userInfo = localStorage.getItem('user');

  const user = JSON.parse(userInfo);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
  };

  const handleAddAddress = async () => {
    const { area, lat, lng } = address;
    const data = { area, lat, lng, city: city };
    await API('put', `/users/addAddress/${user?._id}`, { address: data }).then(res => {
      console.log('rrrrrr', res);
      setCity('');
      setAddress({
        area: '',
        lat: '',
        lng: ''
      });
      setAllAddresses([]);
      setOpen(false);
      window.location.reload();
    });
  };

  console.log('Address ', allAddresses);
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
                <input
                  type="text"
                  class="form-control"
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  value={city}
                  onChange={e => handleGetAddress(e)}
                  placeholder="Lahore. Pakistan"
                />
              </div>
            </form>

            <Autocomplete
              id="combo-box-demo"
              options={allAddresses}
              // onChange={e => handleAddressChange(e)}
              value={address?.area}
              onInputChange={(event, newInputValue) => {
                handleAddressChange(newInputValue);
                console.log('Change value ', newInputValue);
                // setInputValue(newInputValue);
              }}
              getOptionLabel={option => option?.area}
              renderInput={params => (
                <TextField
                  {...params}
                  label="Address"
                  variant="outlined"
                  // onChange={e => handleGetAddress(e)}
                />
              )}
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
