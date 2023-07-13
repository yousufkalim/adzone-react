import React from 'react';
import SalesPageHeader from '../components/CommonComponents/PageHeader';
import Appbar from '../components/CommonComponents/Navbars';
import Footer from '../components/CommonComponents/Footer';
import TermsAndConditionsData from '../components/TermsAndConditions/TermsAndConditonsComponent';

export default function TermsAndConditions() {
  return (
    <>
      <Appbar />
      <SalesPageHeader
        heading='Privacy Policy'
        description="There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable."
      />
      <TermsAndConditionsData />
      <Footer />
    </>
  );
}
