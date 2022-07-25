import React from 'react'
import Footer from '../components/Common/Footer';
import Appbar from "../components/Common/Navbars";
import StoresPageHeader from "../components/Common/PageHeader";
import FavoriteCards from '../components/Favorite_Sales/FavoriteCards';
const Favorite_sales = () => {
    return (
        <>
            <Appbar />
            <StoresPageHeader
                heading="Favorite Sales"
                description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text."
            />
            <FavoriteCards />
            <Footer />
        </>
    )
}

export default Favorite_sales;