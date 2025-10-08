import React from 'react';
import { UserComponent } from '@/types/userComponent';
import DestinationSearch from '@/components/common/DestinationSearch';

const Index: UserComponent = () => {

    return (
        <div>
            <div className='content mt-3'>
                <div className="card esimMain-content">
                    <div className="card-header border-0 bg-transparent mt-2">
                        <h3 className="card-title header-content">Add New eSIM</h3>
                    </div>
                    <DestinationSearch pageType="new-sim" />
                </div>
            </div>
        </div>
    )
}
Index.useUserLayout = true;
export default Index