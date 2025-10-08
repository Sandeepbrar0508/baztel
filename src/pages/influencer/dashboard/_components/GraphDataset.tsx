import images from '@/images/images';
import Image from 'next/image';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { fetchRevenue } from '@/store/actions/influencerActions';

export const dataset = [
  { x: 'Jan', y: 3 },
  { x: 'Feb', y: 4 },
  { x: 'March', y: 2.9 },
  { x: 'April', y: 4 },
  { x: 'may', y: 3 },
  { x: 'June', y: 3 },
];

const GraphDataset: React.FC = () => {
     
      // if (isLoading) {
      //     return <div>Loading...</div>;
      // }
  
      // if (error) {
      //     return <div className="error">Error: {error}</div>;
      // }
  return (
    <div>
      <h2>Graph Dataset</h2>
      {/* Render the dataset or any related components here */}
      {/* {revenueData.map((dataPoint, index) => (

        <div key={index}>
          X: {dataPoint.x}, Y: {dataPoint.y}
        </div>
      ))} */}
    </div>
  );
};

export default GraphDataset;
