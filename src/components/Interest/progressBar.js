import React, { useState } from 'react';
import ProgressBar from 'react-bootstrap/ProgressBar';
const progressBar = () => {
  //   const [progress, SetProgress] = useState('0');
  const val = 40;
  return (
    <>
      <ProgressBar now={val} />
    </>
  );
};
export default progressBar;
