import React from 'react';
import LoopIcon from '@mui/icons-material/Loop';

const LoadMore = ({ setLoadMore }) => {
  return (
    <div className="load_More_Header" style={{ textAlign: 'center', paddingTop: '4%' }}>
      <LoopIcon className="load_More_Header_Icon" />
      &nbsp;&nbsp;
      <a onClick={() => setLoadMore(prevState => !prevState)}>Load More</a>
    </div>
  );
};

export default LoadMore;
