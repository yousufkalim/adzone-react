import * as React from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
// import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ReactCodeInput from 'react-code-input';
import api from '../../api';
import { toast } from 'react-toastify';
import { useHistory } from 'react-router-dom';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '45%',
  bgcolor: 'background.paper',
  boxShadow: 24,
  padding: '20px 70px 10px 70px',
  border: 'none',
  outline: 'none',
  borderRadius: '5px',
  background: '#FFFFFF'
};

export default function ConfirmationCode(props) {
  const history = useHistory();

  const handleClose = () => props.setOpenConfirmationCode(false);
  console.log('userInfo', props?.userInfo?.data?.user?._id);
  const userId = props?.userInfo?.data?.user?._id;
  const [formState, setFormState] = React.useState({
    code: ''
  });
  console.log('formState', formState?.code);
  const handleVerifyOtp = () => {
    if (formState?.code?.length && userId?.length) {
      api('put', `/auth/otp/${userId}`, {
        otp: formState?.code
      })
        .then(res => {
          toast.success('OTP Verified');
          console.log('res', res);
          props.setOpenConfirmationCode(false);
          history.push('/change-password');
        })
        .catch(err => {
          console.log('err', err);
          toast.error('OTP Verification Error');
        });
    } else {
      toast.error('Enter OTP');
    }
  };
  return (
    <div>
      <Modal
        open={props.open}
        onClose={handleClose}
        aria-labelledby="keep-mounted-modal-title"
        aria-describedby="keep-mounted-modal-description">
        <Box sx={style} className="codeConfirmModal">
          <Typography
            id="keep-mounted-modal-title"
            variant="h6"
            component="h2"
            sx={{ textAlign: 'center' }}
            className="forgotModalTitle">
            Confirmation{' '}
            <span style={{ color: '#E60965', fontWeight: '600 !important' }}>Code</span>
          </Typography>
          <Typography
            id="keep-mounted-modal-description"
            sx={{ mt: 1, textAlign: 'center' }}
            className="forgotModalDescription">
            Enter the Confirmation code, we sent <br /> you at email@xyz.com
          </Typography>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              margin: '25px 0'
            }}>
            <div className="codeDiv">
              <ReactCodeInput
                className="OtpInputBox"
                fields={6}
                value={formState.code}
                onChange={e => {
                  setFormState(s => ({ ...s, code: e }));
                }}
              />
              {/* <div
                style={{ display: 'flex', justifyContent: 'space-around', width: '50%' }}
                className="codeSubDiv">
                <input type="text" className="modalCodeInput" placeholder="0" maxLength={1} />
                <input type="text" className="modalCodeInput" placeholder="0" maxLength={1} />
                <input type="text" className="modalCodeInput" placeholder="0" maxLength={1} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-around', width: '50%' }}>
                <input type="text" className="modalCodeInput" placeholder="0" maxLength={1} />
                <input type="text" className="modalCodeInput" placeholder="0" maxLength={1} />
                <input type="text" className="modalCodeInput" placeholder="0" maxLength={1} />
              </div> */}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-around', width: '80%' }}>
              <Button variant="outlined" className="DoitLaterButton" onClick={handleClose}>
                Do it later
              </Button>
              <Button onClick={handleVerifyOtp} variant="contained" className="verifyButton">
                Verifiy
              </Button>
            </div>
          </div>
        </Box>
      </Modal>
    </div>
  );
}
