import { useState, useRef } from "react";

import {
  customerContactStore,
  type CustomerContactStoreRequest,
} from "~/api/salesManagementSystem";
import { useNavigate } from "react-router";
import Axios from "axios";

export type ValidationErrors = {
  customer_id?: string[];
  name?: string[];
  name_kana?: string[];
  tel?: string[];
  mobile?: string[];
  role?: string[];
  position?: string[];
  email?: string[];
  phone?: string[];
  is_active?: string[];
  remarks?: string[];
};

export type ValidationErrorResponse = {
  message: string;
  errors: ValidationErrors;
};

export const useCustomerContactCreate = () => {
  const [storeForm, setStoreForm] = useState<CustomerContactStoreRequest>({
    customer_id: 0,
    name: "",
    name_kana: "",
    tel: "",
    mobile: "",
    role: "",
    position: "",
    email: "",
    is_active: true,
    remarks: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);

  const handleChange = (
    key: keyof CustomerContactStoreRequest,
    value: string | boolean | number,
  ) => {
    setStoreForm({
      ...storeForm,
      [key]: value,
    });
  };

  const [error, setError] = useState("");

  const [errors, setErrors] = useState<ValidationErrors>({
    name: [],
    name_kana: [],
    tel: [],
    mobile: [],
    role: [],
    position: [],
    email: [],
    is_active: [],
    remarks: [],
  });

  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (isSubmittingRef.current) {
      return;
    }

    isSubmittingRef.current = true;

    setIsSubmitting(true);

    setError("");
    setErrors({});

    try {
      await customerContactStore(storeForm);

      navigate("/customer-contact");
    } catch (err) {
      setIsSubmitting(false);
      isSubmittingRef.current = false;

      if (Axios.isAxiosError(err) && err.response?.status === 401) {
        return;
      }
      if (Axios.isAxiosError<ValidationErrorResponse>(err) && err.response?.status === 422) {
        const validationErrors = err.response.data.errors;
        setErrors(validationErrors);
      } else {
        setError("連絡先登録に失敗しました");
      }
    }
  };

  return {
    storeForm,
    handleChange,
    error,
    errors,
    handleSubmit,
    isSubmitting,
  };
};
