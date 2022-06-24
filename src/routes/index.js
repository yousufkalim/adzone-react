// Init
import React from "react";
import { Route, Switch } from "react-router-dom";
import Ad_details from "../containers/Ad_details.js";

// Routes
import Home from "../containers/Home.js";

const index = () => {
  return (
    <div>
      <Ad_details/>
    </div>
    // <Switch>
    //   <Route exact path="/" component={Home} />
    // </Switch>
    
  );
};

export default index;
