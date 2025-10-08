import React, { useImperativeHandle, forwardRef } from "react";
import Spinner from "react-bootstrap/Spinner";
import { useDispatch } from "react-redux";
import useReferralDataList from "@/hocks/useReferralDataList";
import { exportReferralData } from "@/store/actions/influencerActions"; 
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import * as XLSX from "xlsx";

interface Registration {
  id?: string;
  total_amount?: number;
  registration_date?: string;
  total_commission?: number;
  repeat_customer?: string;
}

interface RegistrationListProps {
  search: string;
  startDate: string;
  endDate: string;
}

const RegistrationList = forwardRef(
  ({ search, startDate, endDate }: RegistrationListProps, ref) => {
    const [page, setPage] = React.useState(1);
    const limit = 10;
    const dispatch = useDispatch();

    const handlePageChange = (
      event: React.ChangeEvent<unknown>,
      value: number
    ) => {
      setPage(value);
    };

    const {
      data: paginatedData,
      loading,
      error,
      total,
    } = useReferralDataList({
      type: "registers",
      page: page,
      limit: limit,
      search: search,
      startDate: startDate,
      endDate: endDate,
    });

    useImperativeHandle(ref, () => ({
      handleExport: async () => {
        const params = {
          type: "register",
          page: 1,
          limit: 10000,
          search: "",
        };

        const allData = await dispatch<any>(exportReferralData(params));

        if (!allData || allData.length === 0) {
          console.error("No data available for export.");
          return;
        }

        const formattedData = allData.map(
          (registration: Registration, index: number) => ({
            "Sr. No.": String(index + 1).padStart(2, "0"),
            "Date of Registration": registration.registration_date || "N/A",
            "Repeat Customer":
              registration.repeat_customer === "yes" ? "Yes" : "No",
            "Total Amount Spent": registration.total_amount || 0,
            "Total Commission Earned": registration.total_commission || 0,
          })
        );

        const worksheet = XLSX.utils.json_to_sheet(formattedData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "All Registrations");

        XLSX.writeFile(
          workbook,
          `Registration_List_${new Date().toISOString()}.xlsx`
        );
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

    if (error) {
      return (
        <div className="text-center my-4 text-danger">
          <p>Error: {error}</p>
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
                <th>Date of Registration</th>
                <th>Repeat Customer</th>
                <th>Total Amount Spent</th>
                <th>Total Commission Earned</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData?.length > 0 ? (
                paginatedData?.map(
                  (registration: Registration, index: number) => {
                    const {
                      registration_date,
                      repeat_customer,
                      total_commission,
                      total_amount,
                    } = registration;

                    return (
                      <tr key={index}>
                        <td>
                          {String(index + 1 + (page - 1) * limit).padStart(
                            2,
                            "0"
                          )}
                        </td>
                        <td>{registration_date || "N/A"}</td>
                        <td>
                          {repeat_customer === "yes" ? (
                            <button className="green-btn">Yes</button>
                          ) : (
                            <button className="red-btn">No</button>
                          )}
                        </td>
                        <td>{total_amount || 0}</td>
                        <td>{total_commission || 0}</td>
                      </tr>
                    );
                  }
                )
              ) : (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center" }}>
                    No Registration found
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
  }
);

RegistrationList.displayName = "RegistrationList";

export default RegistrationList;
