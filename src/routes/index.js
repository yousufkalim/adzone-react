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
import Summer from "../containers/Summer_Sale.js";
// Routes
import Home from "../containers/Home.js";
import Favorite_Sale from "../containers/Favorite_sales.js";
import Favorite_Store from "../containers/Favorite_Store.js";
import Terms_And_Contitions from "../containers/Terms_And_Contitions.js";
import Privacy_Policy from "../containers/Privacy";
import Profile from "../containers/Profile.js";
import ProEdit from "../containers/ProfileEdit";
import ProfilePassword from "../containers/ProfilePassword.js";
import ProfileNotifications from "../containers/ProfileNotifications.js";

const index = () => {
  return (

    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/adddetails" component={Ad_details} />
      <Route exact path="/storedetail" component={StoreDetails} />
      <Route exact path="/sales" component={Sales} />
      <Route exact path="/stores" component={Stores} />
      <Route exact path="/summer" component={Summer} />
      <Route exact path="/favoritesale" component={Favorite_Sale} />
      <Route exact path="/favoritestore" component={Favorite_Store} />
      <Route exact path="/termsandconditions" component={Terms_And_Contitions} />
      <Route exact path="/privacy" component={Privacy_Policy} />
      <Route exact path="/profile" component={Profile} />
      <Route exact path="/profileedit" component={ProEdit} />
      <Route exact path="/profilepassword" component={ProfilePassword} />
      <Route exact path="/profilenotification" component={ProfileNotifications} />
      <Route exact path="/login" component={Login} />
      <Route exact path="/signup" component={Signup} />
      <Route exact path="/Changepassword" component={ChangePassword} />
    </Switch>
  );
};

export default index;