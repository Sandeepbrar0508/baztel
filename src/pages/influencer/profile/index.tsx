import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { influencerComponent } from "@/types/influencerComponent";
import Accordion from "react-bootstrap/Accordion";
import PersonalInformation from "@/components/common/PersonalInformation";
import EditPersonalInformation from "@/components/common/EditPersonalInformation";
import ReferralCode from "./_components/ReferralCode";
import ReferralCommission from "./_components/ReferralCommision";
import images from "@/images/images";
import { Spinner } from "react-bootstrap";
import {
  connectAccount,
  getAccountStatus,
} from "@/store/actions/stripeActions";
import { AppDispatch } from "@/store/store";

const Index: influencerComponent = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [accountStatus, setAccountStatus] = useState<string | null>(null);
  const [isFetchingStatus, setIsFetchingStatus] = useState(true); 

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleConnectAccount = async () => {
    try {
      setIsLoading(true);
      const result = await dispatch(connectAccount());
      if (result) {
        window.location.href = result.onboarding_url;
        console.log("Account connected successfully");
      } else {
        console.error("Failed to connect account");
      }
    } catch (error) {
      console.error("An error occurred while connecting the account", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const checkStatus = async () => {
      setIsFetchingStatus(true); 
      const status = await dispatch(getAccountStatus());
      setAccountStatus(status);
      setIsFetchingStatus(false); 
    };

    checkStatus();
  }, [dispatch]);

  return (
    <div>
      <div className="content mt-3">
        <div className="card esimMain-content">
          <div className="card-header flex-wrap gap-2 border-0 bg-transparent p-3 p-sm-4 pb-0 d-flex align-items-center justify-content-between">
            <h3 className="card-title m-0 header-content">Profile</h3>
            <div className="d-flex align-items-center gap-2">
              <button
                className="edit-btn shadow-none d-flex align-items-center gap-2"
                onClick={handleEditToggle}
              >
                {isEditing ? (
                  <> Profile </>
                ) : (
                  <>
                    <img src={images.EditBtn.src} alt="" /> Edit
                  </>
                )}
              </button>
              <button
                style={{minHeight:44}}
                className="edit-btn bg-transparent shadow-none d-flex align-items-center gap-2"
                onClick={handleConnectAccount}
                type="button"
             // Disable button while fetching
              >
                {isFetchingStatus ? (
                  <Spinner animation="border" size="sm" />
                ) : isLoading ? (
                  <Spinner animation="border" size="sm" />
                ) : (
                  <img src={images.AddIcon.src} alt="" />
                )}
                {!isFetchingStatus &&
                  (accountStatus === "verified"
                    ? " Update Account"
                    : accountStatus == null
                    ? " Connect Account"
                    : accountStatus)}
              </button>
            </div>
          </div>
          <div className="p-2 p-sm-4 userPayment-tabbing">
            {isEditing ? (
              <Accordion
                defaultActiveKey="0"
                className="profilePage profile-card p-sm-2 pb-0 mb-3"
              >
                <div>
                  <EditPersonalInformation />
                </div>
              </Accordion>
            ) : (
              <>
                <Accordion
                  defaultActiveKey="0"
                  className="profilePage profile-card p-sm-2 pb-0 mb-3"
                >
                  <div>
                    <PersonalInformation />
                  </div>
                </Accordion>
                <Accordion
                  defaultActiveKey="0"
                  className="profilePage profile-card p-sm-2 pb-0 mb-3"
                >
                  <div>
                    <ReferralCommission />
                  </div>
                </Accordion>
                <div><ReferralCode accountStatus={accountStatus} /></div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

Index.useInfluencerLayout = true;
export default Index;
