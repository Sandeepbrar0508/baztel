import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

// Dynamically import Chart without server-side rendering
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

interface StatsPieChartProps {
  totalVolume: number;
  orderUsage: number;
}

const StatsPieChart: React.FC<StatsPieChartProps> = ({ totalVolume, orderUsage }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Ensures component only renders on the client
    setIsClient(true);
  }, []);

  const data = [orderUsage || 0, totalVolume || 0];

  const options: ApexCharts.ApexOptions = {
    chart: {
      type: 'donut',
      width: 10,
      height: 'auto',
    },
    colors: ['#0089f6', '#ffbc42'],
    labels: ['Used data', 'Total data'],
    legend: {
      position: 'bottom',
    },
    dataLabels: {
      enabled: false, 
    },
    responsive: [
      {
        breakpoint: 768, // For tablets and large phones
        options: {
          chart: {
            width: '50%',
            height: '300', // Adjust height as needed
          },
          legend: {
            position: 'bottom',
          },
        },
      },
      {
        breakpoint: 480, // For mobile phones
        options: {
          chart: {
            width: '100%',
            height: '250', // Adjust height as needed
          },
          legend: {
            position: 'bottom',
          },
        },
      },
    ],
  };

  if (!isClient) {
    return null; // Render nothing on the server
  }

  return (
    <Box position="relative">
      <Chart options={options} series={data} type="donut" />
    </Box>
  );
};

export default StatsPieChart;
