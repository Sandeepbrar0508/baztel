import React, { useEffect, useState } from 'react';
import { influencerComponent } from '@/types/influencerComponent';
import Accordion from 'react-bootstrap/Accordion';
import ChangePassword from '@/components/common/ChangePassword';

const Index: influencerComponent = () => {
   
    return (
        <div>
            <div className='content mt-3'>
                <div className="card esimMain-content">
                    <div className="card-header border-0 bg-transparent mt-2">
                        <h3 className="card-title header-content">Change Password</h3>
                    </div>
                    <div className="card-body table-tabbing userPayment-tabbing">
                        <Accordion defaultActiveKey="0" className='profilePage'>
                            <ChangePassword />
                        </Accordion>
                    </div>
                </div>
            </div>
        </div>
    )
}
Index.useInfluencerLayout = true;
export default Index