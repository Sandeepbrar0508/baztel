import React, { useState } from 'react';
import useTransactions from '@/hocks/useTransactions';
import { useDispatch } from 'react-redux';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import Spinner from "react-bootstrap/Spinner";

const TransactionHistoryList = () => {
    const [page, setPage] = useState(1); 
    const limit = 10; 
    const { transactions, loading, error, total } = useTransactions(page, limit);

    const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
        setPage(value); 
    };

    if (loading) {
        return (
          <div className="loader-overlay">
            <Spinner
              animation="border"
              role="status"
              style={{ borderColor: '#8c82fc', borderTopColor: 'transparent' }}
            >
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          </div>
        );
    }
    // if (error) return <p className="text-danger">{error}</p>;

    return (
        <div>
            <div className="table-responsive tabTable">
                <table style={{ width: '100%' }}>
                    <thead>
                        <tr>
                            <th>Sr.No.</th>
                            <th>Date & Time</th>
                            <th>Amount</th>
                            <th>Discount</th>
                            <th>Paid</th>
                            <th>Method</th>
                            <th>Status</th>
                            <th>Invoice</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions?.length > 0 ? (
                            transactions?.map((transaction, index) => (
                                <tr key={transaction?.id}>
                                    <td>{(page - 1) * limit + index + 1}</td>
                                    <td>{transaction?.created_at_formatted}</td>
                                    <td>{transaction?.currency} ${transaction?.amount}</td>

                                    <td>
                                        {transaction?.discount > 0 ? (
                                            `${transaction?.currency} ${transaction?.discount} %`
                                        ) : (
                                            '0'
                                        )}
                                    </td>
                                    <td>{transaction?.currency} ${transaction?.paid_amount}</td>
                                    <td>{transaction?.card_digit ? `**** **** **** ${transaction.card_digit}` : "Unknown"}</td>
                                    <td>
                                        <button
                                            className={` ${
                                            transaction?.status === "Success"
                                                ? "green-btn"
                                                : transaction?.status === "Pending"
                                                ? "red-btn"
                                                : "red-btn"
                                            }`}
                                        >
                                            {transaction?.status}
                                        </button>
                                    </td>
                                    <td>
                                        {transaction?.invoice ? (
                                            <a className='text-primary fw-semibold' href={transaction.invoice} target="_blank" rel="noopener noreferrer">
                                                Download
                                            </a>
                                        ) : (
                                            "N/A"
                                        )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} style={{ textAlign: "center", padding: "20px" }}>No Transactions Found</td>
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
};

export default TransactionHistoryList;
