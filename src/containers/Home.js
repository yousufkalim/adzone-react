// Init
import React from 'react';
import { useEffect } from 'react';

// Importing Components
import Header from '../components/Home/Header';
import Navbars from '../components/Common/Navbars';
import Carts from '../components/Home/Carts';
import PopularSales from '../components/Home/PopularSales';
import PopularStore from '../components/Home/PopularStore';
import Footer from '../components/Common/Footer';
import ChooseInterest from './choose_Interest';
import AppAdd from '../components/Home/AppAdd';

// Home Component
export default function Home() {
  const [open, setOpen] = React.useState(false);
  useEffect(() => {
    setOpen(true);
  }, []);
  return (
    <>
      <div>
        <Navbars />
        <Header />
        <Carts />
        <PopularSales />
        <PopularStore />
        <Footer footerAdd />
      </div>
      <div>
        <ChooseInterest open={open} setOpen={setOpen} />
      </div>
    </>
  );
}
