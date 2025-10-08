import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Col, Button, Row, Spinner } from 'react-bootstrap';
import { RootState, AppDispatch } from "@/store/store";
import { updateProfile } from '@/store/actions/authActions';
import { getCountries } from '@/store/actions/countryActions';
import { useForm, FormProvider } from 'react-hook-form';
import TextInput from '@/components/inputs/TextInput'; // Import the custom TextInput component
import EmailInput from '@/components/inputs/EmailInput'; // Import the custom EmailInput component
import TextAreaInput from '@/components/inputs/TextAreaInput'; // Import the custom TextAreaInput component
import SelectInput from '@/components/inputs/SelectInput'; // Import the custom SelectInput component

interface ProfileFormData {
  first_name: string;
  last_name: string;
  email: string;
  country_code?: string;
  address: string;
}

const EditPersonalInformation = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch<AppDispatch>();

  const [loading, setLoading] = useState(false);
  const methods = useForm();
  const { setValue, handleSubmit } = methods;

  useEffect(() => {
    if (user) {
      setValue('first_name', user.first_name || '');
      setValue('last_name', user.last_name || '');
      setValue('email', user.email || '');
      setValue('country_code', user.country_code || ''); 
      setValue('address', user.address || '');
      setValue('phone_number', user.phone_number || ''); 
      setValue('company_name', user.company_name || '');
      setValue('additional_info', user.additional_info || '');
    }
  }, [user, setValue]);

  useEffect(() => {
    const fetchCountries = async () => {
      const response = await dispatch(getCountries({ search: "", limit: 0, is_popular: false }));
    };

    fetchCountries();
  }, [dispatch]);

  const countries = useSelector((state: RootState) => state.country.countries);

  const countryOptions = countries.map((country: any) => ({
    label: country.code,
    value: country.code
  }));

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      await dispatch(updateProfile(data));
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <form className='p-0 p-sm-3' onSubmit={handleSubmit(onSubmit)}>
        <Row>
          <Col md={6}>
            <TextInput
              name="first_name"
              label="First Name"
              labelClass="form-label"
              placeholder="First name"
              isRequired={true}
              requiredSign={true}
            />
          </Col>
          <Col md={6}>
            <TextInput
              name="last_name"
              label="Last Name"
              labelClass="form-label"
              placeholder="Last name"
              isRequired={true}
              requiredSign={true}
            />
          </Col>
          <Col md={6}>
            <EmailInput
              name="email"
              label="Email"
              labelClass="form-label"
              placeholder="Enter your email"
              readOnly={true}
              requiredSign={true}
            />
          </Col>
          <Col md={6}>
            <SelectInput
              name="country_code"
              label="Country Code"
              labelClass="form-label"
              options={countryOptions}
              placeholder="Select a country"
              isRequired={true}
              requiredSign={true}
              defaultValue={user?.country_code || ''}
            />
          </Col>
          {user?.user_type == "Partner" && (
            <>
            <Col md={6}>
              <TextInput
                name="phone_number"
                label="Phone Number"
                labelClass="form-label"
                placeholder="Enter your phone number"
                isRequired={true}
                requiredSign={true}
              />
            </Col>
            <Col md={6}>
             <TextInput
               name="company_name"
               label="Company Name"
               labelClass="form-label"
               placeholder="Enter your company name"
               isRequired={true}
               requiredSign={true}
             />
            </Col>
            </>
          )}

          <Col md={6}>
            <TextAreaInput
              name="address"
              label="Address"
              labelClass="form-label"
              placeholder="Enter your address"
              isRequired={true}
              requiredSign={true}
            />
          </Col>

          {user?.user_type == "Partner" && (
            <>
           
            <Col md={6}>
              <TextAreaInput
                name="additional_info"
                label="Additional Information"
                labelClass="form-label"
                placeholder="Enter your additional information"
              />
            </Col>
            </>
          )}

        </Row>
        <Button type="submit" className="modalSave-btn mt-4" disabled={loading}>
          {loading ? (
            <>
              <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" /> Submitting...
            </>
          ) : (
            "Submit"
          )}
        </Button>
      </form>
    </FormProvider>
  );
};

export default EditPersonalInformation;
