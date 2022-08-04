import React from 'react';
import SalesPageHeader from '../components/Common/PageHeader';
import Appbar from '../components/Common/Navbars';
import Footer from '../components/Common/Footer';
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
