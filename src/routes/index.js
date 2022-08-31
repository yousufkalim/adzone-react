// Init
import React, { useEffect } from 'react';
import { Route, Switch, Redirect } from 'react-router-dom';

import Ad_details from '../containers/Ad_details.js';
import Signup from '../containers/Signup.js';
import ChangePassword from '../components/Login/ChangePassword';
import Login from '../containers/Login';
import StoreDetails from '../containers/Store_details';
import Sales from '../containers/Sales';
import Stores from '../containers/Stores';
import SearchAll from '../containers/SearchAll.js';
import Search404 from '../containers/Search404';
import ProfileAdress from '../containers/ProfileAddress';

// Routes
import TermsAndConditions from '../containers/TermsAndConditions';
import PrivacyPolicy from '../containers/PrivacyPolicy';
// Routes
import Home from '../containers/Home.js';
import summer_Sale from '../containers/summer_Sale.js';
import favorite_Sales from '../containers/favorite_Sales.js';
import favorite_Stores from '../containers/favorite_Stores.js';
import SearchAds from '../containers/SearchAds.js';
import SearchStores from '../containers/SearchStores.js';
import Notification from '../containers/Notification.js';

import Privacy_Policy from '../containers/Privacy';
import Profile from '../containers/Profile.js';
import ProEdit from '../containers/ProfileEdit';
import ProfilePassword from '../containers/ProfilePassword.js';
import ProfileNotifications from '../containers/ProfileNotifications.js';

const Index = () => {
  const [user, setUser] = React.useState();
  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem('user')));
  }, [localStorage.getItem('user')]);
  // const user = JSON.parse(localStorage.getItem('user'));

  return (
    <Switch>
      <Route exact path='/' component={Home} />
      <Route exact path='/adddetails/:id' component={Ad_details} />
      <Route exact path='/summersales' component={summer_Sale} />
      <Route exact path='/favoritesales' component={favorite_Sales} />
      <Route exact path='/favoritestores' component={favorite_Stores} />
      <Route exact path='/searchads' component={SearchAds} />
      <Route exact path='/searchstores' component={SearchStores} />
      <Route exact path='/notification' component={Notification} />
      <Route exact path='/storedetail/:id' component={StoreDetails} />
      <Route exact path='/sales' component={Sales} />
      <Route exact path='/stores' component={Stores} />
      <Route exact path='/login' component={Login} />
      <Route exact path='/signup' component={Signup} />
      <Route exact path='/Change-password' component={ChangePassword} />
      <Route exact path='/search-all' component={SearchAll} />
      <Route exact path='/search-404' component={Search404} />
      <Route exact path='/profile-address' component={ProfileAdress} />
      {/* {user ? ( */}
      <>
        <Route exact path='/termsandconditions' component={TermsAndConditions} />
        <Route exact path='/privacy' component={Privacy_Policy} />
        <Route exact path='/profile' component={Profile} />
        <Route exact path='/profileedit' component={ProEdit} />
        <Route exact path='/profilepassword' component={ProfilePassword} />
        <Route exact path='/profilenotification' component={ProfileNotifications} />
      </>
      {/* ) : (
        <Redirect from='*' to='/' />
      )} */}
    </Switch>
  );
};

export default Index;
