import React from 'react'
import Footer from '../components/Common/Footer';
import Appbar from "../components/Common/Navbars";
import StoresPageHeader from "../components/Common/PageHeader";
import Sale_Favorite from "../components/Favorite_Store/Favorite_Store_Cards"
const Favorite_Store = () => {
    return (
        <>
            <Appbar />
            <StoresPageHeader
                heading="Favorite Stores"
                description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text."
            />
            <Sale_Favorite />
            <Footer />
        </>
    )
}

export default Favorite_Store