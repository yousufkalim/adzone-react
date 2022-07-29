import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Addetails from "../../components/AddDetails/add_Details_Data";
import Cancel_Icon from "../../assets/CancelIcon.svg";

export default function TemporaryDrawer(props) {
  const { setState, state } = props;

  const list = (anchor) => (
    <Box
      // className="-danger"
      // sx={{ width: anchor === "top" || anchor === "bottom" ? "auto" : 830 }}
      sx={{ marginTop: "1px" }}
      role="presentation"
    >
      <div className="container-fluid ">
        {/* {console.log(state, "state")} */}
        <img
          onClick={() => {
            // console.log("innnn")
            setState(false);
          }}
          className="CancelIcon"
          src={Cancel_Icon}
          alt="..."
        />

        <div className="row side_Menuimg">
          <img src={Addetails[1].sidemenubannerr} alt="..." />
          <img src={Addetails[1].tag} className="trends_Menu" alt="..." />
          <img src={Addetails[1].DistanceImage} className="Side_Menu_Distance_Image" alt="..." />
          <img src={Addetails[1].heart} className="Side_menu_heart_HeartIcons" alt="..." />
        </div>
      </div>
      <div className="Second_Section_Of_Side_Menu  -danger">
        <div className="container-fluid bdanger  summer_Box">
          <div className="row ">
            <img src={Addetails[1].summer} className="img-fluid summer_Menu " alt="..." />
          </div>
        </div>

        <div className="container-fluid  ">
          <div className="row  ">
            <div className="d-flex justify-content-between">
              <p className="upto_Text">{Addetails[1].upto}</p>
              <div>
                <img
                  src={Addetails[1].summerIcon}
                  className="img-fluid celender "
                  style={{ marginLeft: "-35%", marginTop: "18%" }}
                  alt="..."
                />
                <p className="Summer_Date">{Addetails[1].summerdate}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="container-fluid   ">
          <div className="row  ">
            <div className="upTo_off_logo_box box2 d-flex band">
              <div className="logo ">
                <img src={Addetails[1].Jj} className="img-fluid  " alt="..." />
              </div>
              <div className="Logo_bandName -danger w-100">
                <p className="JunaidJamshaid ">{Addetails[1].J_junaid}</p>

                <div className="d-flex " style={{ marginLeft: "2%", marginTop: "-4%" }}>
                  <img src={Addetails[1].iconstri} alt="..." />

                  <div
                    style={{
                      textAlign: "left",
                      marginTop: "2%",
                    }}
                  >
                    <h5 className="clothingText">{Addetails[1].Clothing}</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="Side_Menu_lorem_text">{Addetails[1].para2}</p>
        <div className="d-flex justify-content-between PIA_Box ">
          <div className="d-flex">
            <img src={Addetails[1].Locationicons} className="img-fluid location_Box " alt="..." />
            <p className="Side_Menu_PIA_text">
              {Addetails[1].PIARoadJoharTownLahore}
              <p className="Lahore">Lahore</p>
            </p>
          </div>
          <img src={Addetails[1].VEctorarrow} className="img-fluid vectorAR" alt="..." />
        </div>
      </div>

      <p style={{ marginTop: "3%" }}></p>
    </Box>
  );

  return (
    <div>
      {["right"].map((anchor) => (
        <React.Fragment key={anchor}>
          <Drawer
            anchor={anchor}
            open={state}
            // onClose={() => setState(true)}
          >
            {list(anchor)}
          </Drawer>
        </React.Fragment>
      ))}
    </div>
  );
}
