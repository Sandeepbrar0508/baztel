import React, { useState } from 'react';
import Image from "next/image";
import images from '@/images/images';
import AddModal from './AddModal';
// import { removeStripeCard } from '@/store/actions/stripeActions';
import { useDispatch } from 'react-redux';
import { RootState, AppDispatch } from "@/store/store";
import { confirmAction } from '@/utils/sweetAlert'
import useCardList from '@/hocks/useCardList';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import Spinner from "react-bootstrap/Spinner";

const PaymentMethodList = () => {

  const dispatch = useDispatch<AppDispatch>();
  const [page, setPage] = useState(1);
  const limit = 10;
  const { cards, loading, error, total } = useCardList(page, limit);

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  // const handleDeleteCard = async (cardId: number) => {
  //   const isConfirmed = await confirmAction(
  //     'Are you sure?',
  //     'Do you really want to delete this card?',
  //     'Yes, delete it!',
  //     'No, keep it'
  //   );

  //   if (isConfirmed) {
  //     deleteCard(cardId);
  //   }
  // };

  // const deleteCard = async (id: number) => {
  //   await dispatch(removeStripeCard(id));
  // };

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

  return (
    <div>
       <AddModal />
      <div className="table-responsive tabTable">
        <table style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>Sr.No.</th>
              <th>Card Holder Name</th>
              <th>Card No</th>
              <th>Card Expire</th>
              {/* <th>Action</th> */}
            </tr>
          </thead>
          <tbody>
            {cards.length > 0 ? (
              cards.map((card, index) => (
                <tr key={card?.id}>
                  <td>{index + 1 + (page - 1) * limit}</td> 
                  <td>{card?.name_on_card}</td>
                  <td>{card?.card_digit}</td>
                  <td>{card?.card_expiry_month}/{card?.card_expiry_year}</td>
                  {/* <td>
                    <div className="d-flex gap-2">
                      <div onClick={() => handleDeleteCard(card?.id)}>
                        <img src={images.TableDeleteIcon.src} alt="delete" />
                      </div>
                    </div>
                  </td> */}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", padding: "20px" }}>No Cards Found</td>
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

export default PaymentMethodList;
