// Init
import React from 'react';
import { Route, Switch } from 'react-router-dom';
import Ad_details from '../containers/Ad_details.js';
import chooseCategories from '../containers/chooseCategories';

// Routes
import Home from '../containers/Home.js';

const index = () => {
  return (
    // <div>
    //   <Ad_details/>
    // </div>
    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/adddetails" component={Ad_details} />
      <Route exact path="/chooseCategories" component={chooseCategories} />
    </Switch>
  );
};

export default index;
