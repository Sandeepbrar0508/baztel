import React, { useImperativeHandle, forwardRef } from "react";
import Spinner from "react-bootstrap/Spinner";
import { useDispatch } from "react-redux";
import useReferralDataList from "@/hocks/useReferralDataList";
import { exportReferralData } from "@/store/actions/influencerActions"; 
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import * as XLSX from "xlsx";

interface Payment {
  id?: string;
  original_price?: number;
  payout_date?: string;
  payment_date?: string;
  commission?: number;
  invoice?: string;
  status?: string;
}

interface PaymentListProps {
  search: string;
  startDate: string;
  endDate: string;
}

const PaymentList = forwardRef(
  ({ search, startDate, endDate }: PaymentListProps, ref) => {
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
      type: "payments",
      page: page,
      limit: limit,
      search: search,
      startDate: startDate,
      endDate: endDate,
    });

    useImperativeHandle(ref, () => ({
      handleExport: async () => {
        const params = {
          type: "payment",
          page: 1,
          limit: 10000,
          search: "",
        };

        const allData = await dispatch<any>(exportReferralData(params));

        if (!allData || allData.length === 0) {
          console.error("No data available for export.");
          return;
        }

        const formattedData = allData.map((payment: Payment, index: number) => ({
          "Sr. No.": String(index + 1).padStart(2, "0"),
          Invoice: payment.invoice || "N/A",
          "Total Amount": payment.original_price || 0,
          Commission: payment.commission || 0,
          "Payout Date": payment.payout_date || "N/A",
          Status: payment.status === "Receieved" ? "Received" : "Pending",
        }));

        const worksheet = XLSX.utils.json_to_sheet(formattedData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "All Payments");

        XLSX.writeFile(
          workbook,
          `Payment_List_${new Date().toISOString()}.xlsx`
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
                <th>Invoice</th>
                <th>Total Amount</th>
                <th>Commission</th>
                <th>Payout Date</th>
                <th>Payment Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData?.length > 0 ? (
                paginatedData?.map((payment: Payment, index: number) => {
                  const {
                    invoice,
                    original_price,
                    commission,
                    payout_date,
                    payment_date,
                    status,
                  } = payment;

                  return (
                    <tr key={index}>
                      <td>
                        {String(index + 1 + (page - 1) * limit).padStart(
                          2,
                          "0"
                        )}
                      </td>
                      <td>
                        {invoice ? (
                          <a
                            style={{ color: "#777777" }}
                            href={invoice}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Download
                          </a>
                        ) : (
                          "N/A"
                        )}
                      </td>
                      <td>{original_price || 0}</td>
                      <td>{commission || 0}</td>
                      <td>{payout_date || "N/A"}</td>
                      <td>{payment_date || "N/A"}</td>
                      <td>
                        {status === "Receieved" ? (
                          <button className="green-btn">Received</button>
                        ) : status === "Refund" ? (
                          <button className="red-btn">Refund</button>
                        ) : (
                          <button className="red-btn">Pending</button>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center" }}>
                    No Payment found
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

PaymentList.displayName = "PaymentList";

export default PaymentList;
