import React from 'react';
import SalesPageHeader from '../components/CommonComponents/PageHeader';
import Appbar from '../components/CommonComponents/Navbars';
import Footer from '../components/CommonComponents/Footer';
import TermsAndConditionsData from '../components/TermsAndConditions/TermsAndConditonsComponent';

export default function TermsAndConditions() {
  return (
    <>
      <Appbar />
      <SalesPageHeader heading='Terms & Conditions' />
      <TermsAndConditionsData />
      <Footer />
    </>
  );
}
