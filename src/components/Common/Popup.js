import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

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
  allAddresses,
  handleSubmit,
  handleGetAddress,
  handleAddressChange
}) {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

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
                  {' '}
                  Add <span>Address</span>
                </p>
              </Typography>
              <p className="descr">
                Enter your email and we sent your <br /> verification code
              </p>
            </div>
          </div>

          <div className="allForms">
            <form>
              <div class="form-group_" style={{ marginBottom: '2%' }}>
                <input
                  type="email"
                  class="form-control"
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  placeholder="Lahore. Pakistan"
                />
              </div>
            </form>

            <Autocomplete
              id="combo-box-demo"
              options={allAddresses}
              onChange={e => handleAddressChange(e)}
              renderInput={params => (
                <TextField
                  {...params}
                  label="Address"
                  variant="outlined"
                  onChange={e => handleGetAddress(e)}
                />
              )}
            />
          </div>

          <div className="addDiscard">
            <Button className="popupButtons discard noHover" variant="outlined">
              Discard
            </Button>
            <Button className="popupButtons add noHover" variant="contained">
              Add
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}
