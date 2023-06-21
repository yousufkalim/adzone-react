import * as React from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import api from '../../api';
import { toast } from 'react-toastify';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 470,
  bgcolor: 'background.paper',
  boxShadow: 24,
  padding: '5px 20px 5px 20px',
  border: 'none',
  outline: 'none',
  borderRadius: '5px',
  background: '#FFFFFF'
};

export default function ForgotEmail(props) {
  const handleClose = () => props.setOpen(false);
  const [resetEmail, setResetEmail] = React.useState('');
  const handleForgetPassword = () => {
    api('put', `/auth/forgot/${resetEmail}`)
      .then(res => {
        toast.success('Verification Email Sent!');
        console.log('res', res);
        props.setUserInfo(res);
        props.setOpen(false);
        props.setOpenConfirmationCode(true);
      })
      .catch(err => {
        console.log('err', err);
        toast.error('Email Verification Eroor');
      });
  };
  return (
    <div>
      <Modal
        className="forgetEmailModel"
        open={props.open}
        onClose={handleClose}
        aria-labelledby="keep-mounted-modal-title"
        aria-describedby="keep-mounted-modal-description">
        <Box sx={style}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'flex-end',
              zIndex: '5',
              cursor: 'pointer'
            }}
            onClick={handleClose}>
            <CloseRoundedIcon />
          </div>
          <Typography
            id="keep-mounted-modal-title"
            variant="h6"
            component="h2"
            sx={{ textAlign: 'center' }}
            className="forgotModalTitle">
            Forgot <span style={{ color: '#E60965', fontWeight: '600 !important' }}>Password</span>
          </Typography>
          <Typography
            id="keep-mounted-modal-description"
            sx={{ mt: 1, textAlign: 'center' }}
            className="forgotModalDescription">
            Enter your email, So we can send you a verification code
          </Typography>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              margin: '25px 0'
            }}>
            <input
              type="email"
              required
              className="modalInput"
              placeholder="Enter your Email"
              value={resetEmail}
              onChange={e => setResetEmail(e.target.value)}
            />
            <Button
              onClick={handleForgetPassword}
              variant="contained"
              className="sendInstructionButton">
              Send Reset Instructions
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}
