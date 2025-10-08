import React from 'react';
import { UserComponent } from '@/types/userComponent';
import Image from 'next/image';
import images from '@/images/images';

const Index: UserComponent = () => {

    return (
        <div>
            <div className='content mt-3'>
                <div className="card esimMain-content">
                    <div className="card-header border-0 bg-transparent mt-2">
                        <h3 className="card-title header-content">Activate eSIM</h3>
                    </div>
                    <div className="common-card-dashboard m-3">
                        <div className="activate-content">
                            <img src={images.ActivateEsim.src} alt='img'/>
                            <h2>Your eSIM activation is InProgess</h2>
                            <p>Please wait for few minutes</p>
                            <button className='table-btn'>Try Again</button>
                        </div>
                    </div>  
                    
                </div>
            </div>
        </div>
    )
}
Index.useUserLayout = true;
export default Index