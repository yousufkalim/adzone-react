import React from 'react';
import SalesPageHeader from '../components/Common/PageHeader';
import Appbar from '../components/Common/Navbars';
import Footer from '../components/Common/Footer';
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
