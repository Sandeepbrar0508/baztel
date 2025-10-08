import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { fetchRevenue } from "@/store/actions/influencerActions";

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={tooltipStyles}>
        <p style={{ fontSize: "14px", margin: 0 }}>
          <strong>$ {payload[0].value.toLocaleString()}</strong>
        </p>
      </div>
    );
  }
  return null;
};

const tooltipStyles: React.CSSProperties = {
  background: "#6F64EF",
  color: "#fff",
  border: "1px solid #e5e5e5",
  borderRadius: "8px",
  padding: "8px 12px",
  boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
};

const CustomXAxisTick = ({ x, y, payload, activeLabel }: any) => {
  const isActive = payload.value === activeLabel;
  return (
    <g transform={`translate(${x},${y})`}>
      <circle
        cx={0}
        cy={-10}
        r={isActive ? 6 : 3}
        fill={isActive ? "#6F64EF" : "#B5B5B5"}
      />
      <text
        x={0}
        y={10}
        textAnchor="middle"
        fontSize={12}
        fill="#B5B5B5"
        style={{ fontWeight: isActive ? "bold" : "normal" }}
      >
        {payload.value}
      </text>
    </g>
  );
};

interface FilterProps {
    timeframe: string;
}

const RevenueChart: React.FC<FilterProps> = ({ timeframe }) => {

  const dispatch = useDispatch<AppDispatch>();
  const [activeDot, setActiveDot] = useState<string | null>(null);
  const {
    isLoading,
    revenue: revenueData,
    error,
  } = useSelector((state: RootState) => state.revenue);

  const chartData =
    revenueData?.map((item: any) => ({
      x: item.label,
      y: item.total_revenue,
    })) || [];

  useEffect(() => {
    dispatch(fetchRevenue(timeframe));
  }, [timeframe, dispatch]);

  return (
    <div
      style={{
        width: "100%",
        height: "350px",
        paddingTop: "20px",
        background: "white",
        borderRadius: "16px",
      }}
    >
      <ResponsiveContainer>
        <LineChart
          data={revenueData}
          margin={{ top: 20, right: 0, left: 0, bottom: 0 }}
          onMouseMove={(state) => {
            if (state && state.activeLabel) {
              setActiveDot(state.activeLabel); // Update the active label dynamically
            } else {
              setActiveDot(null);
            }
          }}
          onMouseLeave={() => setActiveDot(null)}
        >
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6F64EF" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#6F64EF" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid vertical={true} horizontal={false} stroke="#E5E5E5" />
          <XAxis
            dataKey="label"
            tick={<CustomXAxisTick  activeLabel={activeDot}/>}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ dx: -10, fontSize: 12, fill: "#B5B5B5" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => {
                if (value >= 1000) {
                  return `$${(value / 1000).toFixed(1)}k`;
                }
                return `$${value}`; 
              }}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{
              strokeDasharray: "4 4",
              stroke: "#6F64EF",
              strokeWidth: 2,
            }}
          />
          <Line
            type="monotone"
            dataKey="total_revenue"
            stroke="#6F64EF"
            strokeWidth={3}
            dot={{
              stroke: "#6F64EF",
              fill: "#fff",
              strokeWidth: 2,
              r: 5,
            }}
            activeDot={{
              r: 8,
              stroke: "#6F64EF",
              strokeWidth: 2,
              fill: "#fff",
            }}
            style={{
              filter: "drop-shadow(0px 4px 6px rgba(111, 100, 239, 0.4))",
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueChart;
