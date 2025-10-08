import React, { useEffect, useState } from 'react';
import { UserComponent } from '@/types/userComponent';
import Accordion from 'react-bootstrap/Accordion';
import PersonalInformation from '@/components/common/PersonalInformation';
import EditPersonalInformation from '@/components/common/EditPersonalInformation';
import ChangePassword from '@/components/common/ChangePassword';
import images from '@/images/images';


const Index: UserComponent = () => {
  const [isEditing, setIsEditing] = useState(false);
  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };
  return (
    <div>
      <div className='content mt-3'>
        <div className="card esimMain-content">
          <div className="card-header border-0 bg-transparent mt-2 d-flex align-items-center justify-content-between">
            <h3 className="card-title header-content">Profile</h3>
           
            <button className='edit-btn shadow-none' onClick={handleEditToggle}> {isEditing ? <><img src={images.ProfileLeftIcon.src} alt=""/> Profile </> : <><img src={images.EditBtn.src} alt="" /> Edit </>}</button>

          </div>
          <div className="card-body table-tabbing userPayment-tabbing">
            <Accordion defaultActiveKey="0" className='profilePage'>
              {isEditing ? (
                <div>
                  <EditPersonalInformation /> {/* Render edit form */}
                </div>
              ) : (
                <div>
                  <PersonalInformation /> {/* Display user's personal information */}
                  {/* Button to toggle edit mode */}
                </div>
              )}
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  )
}
Index.useUserLayout = true;
export default Index