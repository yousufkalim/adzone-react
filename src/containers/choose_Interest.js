import * as React from "react";
import Categories from "../components/choose_Interest/Categories";
import StoreCompanies from "../components/choose_Interest/StoreCompanies";
import InterestSales from "../components/choose_Interest/InterestSales";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Fab from "@mui/material/Fab";
import { ReactComponent as TickIcon } from "../assets/chooseInterest/tickIcon.svg";
import { ReactComponent as Next } from "../assets/chooseInterest/nextIcon.svg";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "60%",
  bgcolor: "background.paper",
  borderRadius: "20px",
  boxShadow: 24,
  outline: "none",
};

function Choose_Interest(props) {
  const handleClose = () => props.setOpen(false);

  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1440 },
      items: 1,
      partialVisibilityGutter: 8,
    },
    tablet: {
      breakpoint: { max: 1440, min: 641 },
      items: 1,
    },
    mobile: {
      breakpoint: { max: 641, min: 0 },
      items: 1,
    },
  };
  const ButtonGroup = ({ next, previous, goToSlide, ...rest }) => {
    const {
      carouselState: { currentSlide },
    } = rest;
    return (
      <div
        className="carousel-button-group"
        style={{ position: "absolute", right: "5%", top: "33%" }}
      >
        {currentSlide === 4 ? (
          <>
            <Fab
              className="CarouselRightArrow"
              onClick={() => {
                props.setOpen(false);
              }}
            >
              <TickIcon />
            </Fab>
          </>
        ) : (
          <>
            <Fab
              className="CarouselRightArrow"
              onClick={() => {
                goToSlide(currentSlide + 1);
              }}
            >
              <Next />
            </Fab>
          </>
        )}
      </div>
    );
  };
  return (
    <div>
      <Modal
        open={props.open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="interestModal">
          <Carousel
            className="interestCarousal"
            partialVisible={true}
            responsive={responsive}
            infinite={true}
            arrows={false}
            renderArrowNext={true}
            autoPlay={false}
            customButtonGroup={<ButtonGroup />}
          >
            <Categories />
            <StoreCompanies />
            <InterestSales />
          </Carousel>
        </Box>
      </Modal>
    </div>
  );
}
export default Choose_Interest;
