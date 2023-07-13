import React from 'react'
import Footer from '../components/CommonComponents/Footer';
import Appbar from "../components/CommonComponents/Navbars";
import StoresPageHeader from "../components/CommonComponents/PageHeader";
import TermAndConditions from '../components/TermAndConditions';
const Terms_And_Contitions = () => {
    return (
        <>
            <Appbar />
            <TermAndConditions />
            <Footer />
        </>
    )
}

export default Terms_And_Contitions