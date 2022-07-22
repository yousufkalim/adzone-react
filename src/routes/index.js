// Init
import React from "react";
import { Route, Switch } from "react-router-dom";


// Routes
import Home from "../containers/Home.js";
import Ad_details from "../containers/Ad_details.js";
import summer_Sale from "../containers/summer_Sale.js";
import favorite_Sales from "../containers/favorite_Sales.js";
import favorite_Stores from "../containers/favorite_Stores.js";
import Choose_Interest from "../containers/Choose_Interest.js";
import SearchAds from "../containers/SearchAds.js";
import SearchStores from "../containers/SearchStores.js";
import Notification from "../containers/Notification.js";

const index = () => {
  return (
    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/adddetails" component={Ad_details} />
      <Route exact path="/summersales" component={summer_Sale} />
      <Route exact path="/favoritesales" component={favorite_Sales} />
      <Route exact path="/favoritestores" component={favorite_Stores} />
      <Route exact path="/chooseinterest" component={Choose_Interest} />
      <Route exact path="/searchads" component={SearchAds} />
      <Route exact path="/searchstores" component={SearchStores} />
      <Route exact path="/notification" component={Notification} />

    </Switch>
    
  );
};

export default index;
