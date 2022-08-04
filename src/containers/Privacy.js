import React from 'react'
import Footer from '../components/Common/Footer';
import Appbar from "../components/Common/Navbars";
import Privacy_Policy from '../components/Privacy_Policy';
const Privacy = () => {
    return (
        <div>
            <Appbar />
            <Privacy_Policy />
            <Footer />
        </div>
    )
}

export default Privacy;