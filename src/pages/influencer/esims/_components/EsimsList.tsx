import React, { useState, useImperativeHandle, forwardRef } from "react";
import Spinner from "react-bootstrap/Spinner";
import { useDispatch } from "react-redux";
import useReferralDataList from "@/hocks/useReferralDataList";
import { exportReferralData } from "@/store/actions/influencerActions"; 
import * as XLSX from "xlsx";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

interface Esim {
  id: string;
  country: string;
  plan: string;
  original_price: number;
  commission: number;
  date?: string;
  order?: {
    status: string;
  };
}

interface EsimsListProps {
  search: string;
}

const EsimsList = forwardRef(({ search }: EsimsListProps, ref) => {
  const [page, setPage] = useState(1);
  const limit = 10;
  const dispatch = useDispatch();

  // Fetch paginated data
  const { data, loading, total } = useReferralDataList({
    type: "esims",
    page: page,
    limit: limit,
    search: search,
  });


  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  // Expose `handleExport` via `ref`
  useImperativeHandle(ref, () => ({
    handleExport: async () => {

      const params = {
        type: "esim",
        page: 1,
        limit: 10000, 
        search: "",
      };

      const allData = await dispatch<any>(exportReferralData(params));

      if (!allData || allData.length === 0) {
        
        console.error("No data available for export.");
        return;
      }

      const formattedData = allData.map((eSim: Esim, index: number) => ({
        "Sr. No.": String(index + 1).padStart(2, "0"),
        Country: eSim.country || "N/A",
        Plan: eSim.plan || "N/A",
        "Original Price": eSim.original_price || 0,
        Commission: eSim.commission || 0,
        Status: eSim.order?.status === "DeActive" ? "Deactivated" : "Active",
      }));

      const worksheet = XLSX.utils.json_to_sheet(formattedData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "eSIM List");
      XLSX.writeFile(workbook, `eSIM_List_${new Date().toISOString()}.xlsx`);
    },
  }));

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
    <div>
      <div className="table-responsive tabTable">
        <table style={{ width: "100%" }}>
          <thead>
            <tr>
              <th>Sr. No.</th>
              <th>Country</th>
              <th>Plan Type</th>
              <th>Plan</th>
              <th>Commission</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data?.length > 0 ? (
              data.map((eSim: Esim, index: number) => {
                const { id, country, plan, original_price, commission, order } = eSim;
                const isDeactivated = order?.status === "DeActive";

                return (
                  <tr key={id}>
                    <td>{String(index + 1 + (page - 1) * limit).padStart(2, "0")}</td>
                    <td>{country}</td>
                    <td>{plan}</td>
                    <td>{original_price}</td>
                    <td>{commission}</td>
                    <td>
                      {isDeactivated ? (
                        <button className="red-btn">Deactivated</button>
                      ) : (
                        <button className="green-btn">Active</button>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} style={{ textAlign: "center" }}>
                  No eSIM found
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
    </div>
  );
});

export default EsimsList;