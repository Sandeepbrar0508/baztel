import React, { useEffect, useState } from "react";
import { influencerComponent } from "@/types/influencerComponent";
import InfluencerDashboardStats from "./_components/InfluencerDashboardStats";
import InfluencerRevenueGraph from "./_components/InfluencerRevenueGraph";
import InfluencerDashboardSales from "./_components/InfluencerDashboardSales";
import { Form } from "react-bootstrap";

const Index: influencerComponent = () => {

  const [filter, setFilter] = useState("monthly");
  const search = '';

  return (
    <div>
      <div className="content mt-3">
        <div className="card esimMain-content">
          <div className="card-header border-0 bg-transparent mt-2">
            <h3 className="card-title header-content">Dashboard</h3>
          </div>
          <div className="card-body userPayment-tabbing">
            <InfluencerDashboardStats />
            <div className="table-tabbing p-4 mx-0 mt-4">
              <div className="d-flex justify-content-between flex-wrap">
                <h4>Total Revenue</h4> 
               <span> 
               <Form.Select 
                    className="graph-filter" 
                    aria-label="Default select example" 
                    onChange={(e) => setFilter(e.target.value)}
                    value={filter} 
                  >
                    <option value="monthly">Monthly</option>
                    <option value="weekly">Weekly</option>
                    <option value="yearly">Yearly</option>
                  </Form.Select>
                </span>
              </div>
              <InfluencerRevenueGraph timeframe={filter} />
            </div>
            <div className="table-tabbing p-4 mx-0 mt-4">
              <div className="d-flex justify-content-between">
                <h4>Top Sales</h4>
              </div>
              <InfluencerDashboardSales search = {search}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
Index.useInfluencerLayout = true;
export default Index;
