import React from "react";
import Grid from "@mui/material/Grid";
import Loginleftimg from "../assets/images/Loginleftside.svg";
import fullWave from "../assets/images/fullWave.svg";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { ReactComponent as GoogleIcon } from "../assets/images/googleIcon.svg";
import { ReactComponent as FacebookIcon } from "../assets/images/facebookIcon.svg";
import ConfirmationCodeModal from "../components/Login/confirmationCodeModal";
import ForgotPasswordModal from "../components/Login/ForgotPasswordModal";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../api";
import { toast } from "react-toastify";
import { useHistory } from "react-router-dom";

export default function Login() {
  const history = useHistory();

  const [open, setOpen] = React.useState(false);
  const [openConfirmationCode, setOpenConfirmationCode] = React.useState(false);
  const [login, setLogin] = React.useState({
    email: "",
    password: "",
  });

  const handleOpen = () => {
    setOpen(true);
  };
  const handleOpenConfirmationModal = () => {
    setOpenConfirmationCode(true);
  };

  const handleChange = (name, value) => {
    setLogin({ ...login, [name]: value });
  };
  const handleLogin = () => {
    API("post", `/auth/login`, login).then((res) => {
      setLogin({
        email: "",
        password: "",
      });
      toast.success("Login sucessfull");
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.token);

      history.push("/");
    });
  };
  return (
    <>
      <motion.div
        animate={{ y: [-1000, 0] }}
        transition={{ ease: "easeOut", duration: 1 }}
      >
        <Grid container spacing={0} className="mainGrid">
          <Grid xs={12} sm={12} md={4.7} style={{ objectFit: "cover" }}>
            <Link to="/" className="linkDecoration">
              <div className="closeIcon_">
                <CloseRoundedIcon />
              </div>
            </Link>
            <div className="LoginLeftImage">
              <img src={Loginleftimg} className="LoginLeftDiv" />
            </div>
          </Grid>
          <Grid xs={12} sm={12} md={7.3} className="loginRightDiv">
            <Link to="/" className="linkDecoration">
              <div className="closeIcon">
                <CloseRoundedIcon />
              </div>
            </Link>
            <div className="loginMainDiv">
              <div className="loginDiv">
                <Typography className="loginTitle">
                  Sign in to AdZone!
                </Typography>
                <div style={{ display: "flex", marginTop: "3%" }}>
                  <div
                    className="googleButton_"
                    onClick={handleOpenConfirmationModal}
                  >
                    <div style={{ padding: "1%", width: "15%" }}>
                      <GoogleIcon className="googleIcon" />
                    </div>
                    <div
                      style={{
                        textAlign: "center",
                        width: "80%",
                      }}
                    >
                      <p className="googleButtonText">Sign in with Google</p>
                    </div>
                  </div>
                  <Button
                    variant="contained"
                    startIcon={<FacebookIcon className="facebookIcon" />}
                    className="facebookButton"
                  />
                </div>
                <div style={{ display: "flex" }}>
                  <div className="empty"></div>
                  <p className="orDiv">Or</p>
                  <div className="empty"></div>
                </div>

                <div style={{ marginTop: "5%", marginBottom: "10%" }}>
                  <p className="loginFieldTitle">Email</p>
                  <input
                    type="text"
                    className="inputField"
                    placeholder="Enter your email"
                    value={login.email}
                    name="email"
                    onChange={(e) =>
                      handleChange(e.target.name, e.target.value)
                    }
                  />

                  <p className="loginFieldTitle">Password</p>
                  <input
                    type="password"
                    className="inputField"
                    placeholder="Enter your password"
                    name="password"
                    value={login.password}
                    onChange={(e) =>
                      handleChange(e.target.name, e.target.value)
                    }
                  />
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      width: "90%",
                    }}
                  >
                    <p className="forgetPassword" onClick={() => handleOpen()}>
                      Forgot password?
                    </p>
                  </div>
                  <Button
                    variant="contained"
                    className="LoginButton"
                    onClick={handleLogin}
                  >
                    Sign in
                  </Button>
                </div>
              </div>
              <div className="footerBottomDiv">
                <p className="footerText">
                  Dont have an account?
                  <Link to="/signup" className="linkDecoration">
                    <span className="footerSpanText"> Sign Up</span>
                  </Link>
                </p>
              </div>
            </div>
          </Grid>
          <div>
            <img src={fullWave} className="fullWave" />
          </div>
        </Grid>
      </motion.div>
      <ForgotPasswordModal open={open} setOpen={setOpen} />
      <ConfirmationCodeModal
        open={openConfirmationCode}
        setOpenConfirmationCode={setOpenConfirmationCode}
      />
    </>
  );
}
