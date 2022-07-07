// Init
import React from "react";
import { Route, Switch } from "react-router-dom";
import Ad_details from "../containers/Ad_details.js";

import Signup from "../containers/Signup.js";
import ChangePassword from "../components/Login/ChangePassword";
import Login from "../containers/Login";
import StoreDetails from "../containers/Store_details";
import Sales from "../containers/Sales";
import Stores from "../containers/Stores";
// Routes
import Home from "../containers/Home.js";

const index = () => {
  return (
    // <div>
    //   <Ad_details/>
    // </div>
    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/adddetails" component={Ad_details} />
      <Route exact path="/storedetail" component={StoreDetails} />
      <Route exact path="/sales" component={Sales} />
      <Route exact path="/stores" component={Stores} />

      <Route exact path="/login" component={Login} />
      <Route exact path="/signup" component={Signup} />
      <Route exact path="/Change-password" component={ChangePassword} />
    </Switch>
  );
};

export default index;
