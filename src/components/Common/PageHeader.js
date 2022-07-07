import React from "react";
export default function SalesPageHeader(props) {
  return (
    <>
      <div className="salesheaderdiv">
        <h1 className="salesHeading">{props.heading}</h1>
        <p className="saleDescription">{props.description}</p>
      </div>
    </>
  );
}
