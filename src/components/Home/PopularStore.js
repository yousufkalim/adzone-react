import React from 'react';
import PopularStoreCards from '../Common/Popular_Store/Popular_Store_Cards';
import { Popular_Store_Home_Data } from '../Common/Popular_Store/Popular_Store_Cards_Data';

function PopularStore(props) {
  console.log('ffffff', props);
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <>
      <div className="popular_Store_Main">
        {user ? (
          <h1 className="popular_Store_Heading">Stores For You</h1>
        ) : (
          <h1 className="popular_Store_Heading">Popular Stores</h1>
        )}
        <hr className="popular_Store_Line" />
        <p className="popular_Store_Desc">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          <br />
          Lorem Ipsum has been the industry's standard dummy text.
        </p>
        <div>
          {user ? (
            <>
              <PopularStoreCards
                data={
                  user?.interest?.brands.length === 0 && user?.interest?.categories.length === 0
                    ? props.allBrands
                    : [...props.interestBrands]
                }
                // data={[...props.allBrands]}
              />
            </>
          ) : (
            <>
              <PopularStoreCards
                data={[...props.allBrands]}
                // data={[...props.allBrands]}
              />
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default PopularStore;
