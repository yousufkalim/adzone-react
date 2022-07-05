// Init
import React from "react";
import { Route, Switch } from "react-router-dom";


// Routes
import Home from "../containers/Home.js";
import Ad_details from "../containers/Ad_details.js";
import summer_Sale from "../containers/summer_Sale.js";

const index = () => {
  return (
    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/adddetails" component={Ad_details} />
      <Route exact path="/summersales" component={summer_Sale} />

    </Switch>
    
  );
};

export default index;
