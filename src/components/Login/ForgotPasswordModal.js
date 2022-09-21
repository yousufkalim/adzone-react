import * as React from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 450,
  bgcolor: "background.paper",
  boxShadow: 24,
  padding: "5px 20px 5px 20px",
  border: "none",
  outline: "none",
  borderRadius: "5px",
  background: "#FFFFFF",
};

export default function ForgotEmail(props) {
  const handleClose = () => props.setOpen(false);

  return (
    <div>
      <Modal
        open={props.open}
        onClose={handleClose}
        aria-labelledby="keep-mounted-modal-title"
        aria-describedby="keep-mounted-modal-description"
        style={{ zIndex: "5000" }}
      >
        <Box sx={style}>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "flex-end",
              zIndex: "1",
            }}
          >
            <CloseRoundedIcon onCLick={handleClose} />
          </div>
          <Typography
            id="keep-mounted-modal-title"
            variant="h6"
            component="h2"
            sx={{ textAlign: "center" }}
            className="forgotModalTitle"
          >
            Forgot{" "}
            <span style={{ color: "#E60965", fontWeight: "600 !important" }}>
              Password
            </span>
          </Typography>
          <Typography
            id="keep-mounted-modal-description"
            sx={{ mt: 1, textAlign: "center" }}
            className="forgotModalDescription"
          >
            Enter your email, So we can send you a verification code
          </Typography>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              margin: "25px 0",
            }}
          >
            <input
              type="text"
              className="modalInput"
              placeholder="Enter your Email"
            />
            <Button variant="contained" className="sendInstructionButton">
              Send Reset Instructions
            </Button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}
