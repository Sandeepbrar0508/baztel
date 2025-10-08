import React from 'react';
import dynamic from 'next/dynamic';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

interface StatsHalfPieChartProps {
  totalDuration: number;
  durationUnit: string;
}

const StatsHalfPieChart: React.FC<StatsHalfPieChartProps> = ({ totalDuration, durationUnit }) => {
  const data = [30, (totalDuration || 0)]; // Assuming 100 is the total for demonstration

  const options: ApexCharts.ApexOptions = {
    chart: {
      type: 'donut',
      width: '100%',
      height: 'auto',
    },
    colors: ['#00b16a', '#e8e9ea'], 
    plotOptions: {
      pie: {
        startAngle: -90,
        endAngle: 90,
        // Adjust innerRadius and outerRadius for the donut effect
        donut: {
          size: '80%',
        },
      },
    },
    dataLabels: {
      enabled: false, 
    },
    legend: { show: false },
    responsive: [
      {
        breakpoint: 768,
        options: {
          chart: {
            height: 300,
          },
        },
      },
      {
        breakpoint: 480,
        options: {
          chart: {
            height: 250,
          },
        },
      },
    ],
  };

  return (
    <Box position="relative">
    <Stack direction="row" justifyContent="center">
      <Chart options={options} series={data} type="donut" />
    </Stack>
    {/* Center label overlay */}
      <Box
        position="absolute"
        top="50%"
        left="50%"
        style={{
          transform: 'translate(-50%, -50%)',
          fontSize: '16px',
          fontWeight: 600,
          color: '#000', // Change text color as needed
        }}
      >
      {/* {totalDuration} Days <br/> */}
      {/* <small> of {totalDuration} Days Used</small> */}
    </Box>
  </Box>
  );
};

export default StatsHalfPieChart;
