import React from 'react';
import { UserComponent } from '@/types/userComponent';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import PaymentMethodList from './_components/PaymentMethodList';
import TransactionHistoryList from './_components/TransactionHistoryList';
import useCardList from '@/hocks/useCardList';

const Index: UserComponent = () => {



  return (
    <div>
      <div className='content mt-3'>
        <div className="card esimMain-content">
          <div className="card-header border-0 bg-transparent mt-2">
            <h3 className="card-title header-content">Payment</h3>
          </div>
          <div className="card-body table-tabbing userPayment-tabbing">
            <Tabs
              defaultActiveKey="payment"
              id="uncontrolled-tab-example"
              className="mb-3 payments-tab"
            >
              <Tab eventKey="payment" title="Payment Method">
                <PaymentMethodList />
              </Tab>
              <Tab eventKey="transaction" title="Transaction History">
                <TransactionHistoryList />
              </Tab>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

Index.useUserLayout = true;

export default Index;
