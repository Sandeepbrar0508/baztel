import React, { useState } from "react";
import images from "@/images/images";
import Image from "next/image";
import Spinner from "react-bootstrap/Spinner";
import useReferralDataList from "@/hocks/useReferralDataList";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

interface sale {
  id: string;
  country_name: string;
  plan: string;
  country_code: string;
  sales?: number;
  country_flag?: string;
}

interface SalesListProps {
  search: string;
}

const InfluencerDashboardSales: React.FC<SalesListProps> = ({ search }) => {
  const [page, setPage] = useState(1);
  const limit = 10;
  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value);
  };

  const dispatch = useDispatch<AppDispatch>();
  const { data, loading, error, total } = useReferralDataList({
    type: "sales",
    page: page,
    limit: limit,
    search: search,
  });
  const referralSales = useSelector(
    (state: RootState) => state.referralSales.data
  );

  if (loading) {
    return (
      <div className="text-center my-4">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  return (
    <>
      <div
        className="table-responsive tabTable"
        style={{ height: "50vh", overflowX: "auto" }}
      >
        <table style={{ width: "100%" }}>
          <thead>
            <tr>
              <th>Sr.No.</th>
              <th>Country</th>
              <th>Country Name</th>
              <th>Plan</th>
              <th>Sales</th>
            </tr>
          </thead>
          <tbody>
            {referralSales?.length > 0 ? (
              referralSales?.map((sale: sale, index: number) => {
                const {
                  id,
                  country_flag,
                  plan,
                  country_code,
                  country_name,
                  sales,
                } = sale;
                return (
                  <tr key={id}>
                    <td>{index + 1}</td>
                    <td>
                      <img src={country_flag} alt="img" />{" "}
                      <span>{country_code}</span>
                    </td>
                    {/* <td>{country_flag}</td> */}
                    <td>{country_name}</td>
                    <td>{plan}</td>
                    <td>{sales}</td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} style={{ textAlign: "center" }}>
                  No Sale found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Stack spacing={2}>
        <Pagination
          count={Math.ceil((total || 0) / limit)}
          page={page}
          onChange={handlePageChange}
          className="cstm-pagination-table"
        />
      </Stack>
    </>
  );
};

export default InfluencerDashboardSales;
