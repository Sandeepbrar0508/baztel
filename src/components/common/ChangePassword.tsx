import React, { useState } from 'react';
import { Button, Col, Row } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { updatePassword } from '@/store/actions/authActions';
import { RootState, AppDispatch } from "@/store/store";
import { useDispatch, useSelector } from 'react-redux';
import { useForm, FormProvider } from 'react-hook-form';
import PasswordInput from '@/components/inputs/PasswordInput';

const ChangePassword = () => {
  const methods = useForm();
  const dispatch = useDispatch<AppDispatch>();

  // Loading state for submission
  const [loading, setLoading] = useState(false);

  // Handle form submission
  const handleSubmit = async (data: any) => {
    const { currentPassword, newPassword, newPassword_confirmation } = data;

    // Start loading
    setLoading(true);

    // Dispatch password update action
    const result = await dispatch(updatePassword({
      currentPassword,
      newPassword,
      newPassword_confirmation,
    }));

    // Stop loading after dispatch completes
    setLoading(false);

    // Handle success and reset form
      if (result.success) {
        methods.reset(); 
    
        // ✅ Logout user after password change (if required)
        localStorage.clear();
        window.location.href = "/login"; // Redirect to login safely
      }
  };

  return (
    <div>
      <FormProvider {...methods}>
        <Form onSubmit={methods.handleSubmit(handleSubmit)}>
          <Row>
            <Col md={12}>
              {/* Using PasswordInput for Current Password */}
              <PasswordInput
                name="currentPassword"
                label="Current Password"
                placeholder="Enter current password"
              />
            </Col>

            <Col md={6}>
              {/* Using PasswordInput for New Password */}
              <PasswordInput
                name="newPassword"
                label="New Password"
                placeholder="Enter new password"
              />
            </Col>

            <Col md={6}>
              {/* Using PasswordInput for Confirm New Password */}
              <PasswordInput
                name="newPassword_confirmation"
                label="Confirm New Password"
                placeholder="Confirm new password"
              />
            </Col>
          </Row>
          
          <Button 
            type="submit" 
            className='modalSave-btn mt-4' 
            disabled={loading} // Disable button while loading
          >
            {loading ? 'Updating...' : 'Submit'}
          </Button>
        </Form>
      </FormProvider>
    </div>
  );
};

export default ChangePassword;
