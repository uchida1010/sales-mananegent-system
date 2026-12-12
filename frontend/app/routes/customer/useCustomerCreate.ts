import { useState, useRef } from "react";

import {
  customerStore,
  type CustomerStoreRequest,
  type CustomerStoreRequestContactsItem,
  type CustomerStoreRequestDeliveriesItem,
} from "~/api/salesManagementSystem";
import { useNavigate } from "react-router";
import Axios from "axios";

export type ValidationErrors = {
  name?: string[];
  name_kana?: string[];
  short_name?: string[];
  address?: string[];
  tel?: string[];
  fax?: string[];
  person_in_charge_id?: string[];
  lead_source_id?: string[];
  is_active?: string[];
  remarks?: string[];

  payment_type?: string[];
  payment_closing_day?: string[];
  payment_month?: string[];
  payment_day?: string[];
  payment_due_type?: string[];

  billing_type?: string[];
  billing_closing_day?: string[];
  billing_payment_month?: string[];
  billing_payment_day?: string[];
  billing_due_type?: string[];

  contacts?: string[];
  deliveries?: string[];

  [key: `contacts.${number}.${string}`]: string[] | undefined;
  [key: `deliveries.${number}.${string}`]: string[] | undefined;
};

export type CustomerContactForm = CustomerStoreRequestContactsItem & {
  clientId: string;
};

export type CustomerDeliveryForm = CustomerStoreRequestDeliveriesItem & {
  clientId: string;
};

export type CustomerCreateForm = Omit<CustomerStoreRequest, "contacts" | "deliveries"> & {
  contacts: CustomerContactForm[];
  deliveries: CustomerDeliveryForm[];
};

export type ValidationErrorResponse = {
  message: string;
  errors: ValidationErrors;
};

export const useCustomerCreate = () => {
  const [storeForm, setStoreForm] = useState<CustomerCreateForm>({
    name: "",
    name_kana: "",
    short_name: "",
    address: "",
    tel: "",
    fax: "",
    person_in_charge_id: null,
    lead_source_id: 1,
    is_active: true,
    remarks: "",

    payment_type: null,
    payment_closing_day: null,
    payment_month: null,
    payment_day: null,
    payment_due_type: null,

    billing_type: null,
    billing_closing_day: null,
    billing_payment_month: null,
    billing_payment_day: null,
    billing_due_type: null,

    contacts: [
      {
        clientId: crypto.randomUUID(),
        name: "",
        name_kana: "",
        tel: "",
        mobile: "",
        email: "",
        role: "",
        position: "",
        is_active: true,
        remarks: "",
      },
    ],
    deliveries: [],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);

  const handleAddContact = () => {
    setStoreForm((prev) => ({
      ...prev,
      contacts: [
        ...(prev.contacts ?? []),
        {
          clientId: crypto.randomUUID(),
          name: "",
          name_kana: "",
          tel: "",
          mobile: "",
          email: "",
          role: "",
          position: "",
          is_active: true,
          remarks: "",
        },
      ],
    }));
  };

  const handleAddDelivery = () => {
    setStoreForm((prev) => ({
      ...prev,
      deliveries: [
        ...(prev.deliveries ?? []),
        {
          clientId: crypto.randomUUID(),
          name: "",
          contact_name: "",
          address: "",
          tel: "",
          remarks: "",
        },
      ],
    }));
  };

  const handleRemoveContact = (index: number) => {
    setStoreForm((prev) => ({
      ...prev,
      contacts: prev.contacts?.filter((_, i) => i !== index),
    }));
  };

  const handleRemoveDelivery = (index: number) => {
    setStoreForm((prev) => ({
      ...prev,
      deliveries: prev.deliveries?.filter((_, i) => i !== index),
    }));
  };

  const handleChange = (
    key: keyof CustomerStoreRequest,
    value: CustomerStoreRequest[keyof CustomerStoreRequest],
  ) => {
    setStoreForm({
      ...storeForm,
      [key]: value,
    });
  };

  const handleContactChange = (
    index: number,
    key: keyof NonNullable<CustomerStoreRequest["contacts"]>[number],
    value: string | number | boolean | null,
  ) => {
    setStoreForm((prev) => ({
      ...prev,
      contacts: prev.contacts?.map((contact, i) =>
        i === index ? { ...contact, [key]: value } : contact,
      ),
    }));
  };

  const handleDeliveryChange = (
    index: number,
    key: keyof NonNullable<CustomerStoreRequest["deliveries"]>[number],
    value: string | null,
  ) => {
    setStoreForm((prev) => ({
      ...prev,
      deliveries: prev.deliveries?.map((delivery, i) =>
        i === index ? { ...delivery, [key]: value } : delivery,
      ),
    }));
  };

  const [error, setError] = useState("");

  const [errors, setErrors] = useState<ValidationErrors>({
    name: [],
    name_kana: [],
    short_name: [],
    address: [],
    tel: [],
    fax: [],
    person_in_charge_id: [],
    lead_source_id: [],
    is_active: [],
    remarks: [],

    payment_type: [],
    payment_closing_day: [],
    payment_month: [],
    payment_day: [],
    payment_due_type: [],

    billing_type: [],
    billing_closing_day: [],
    billing_payment_month: [],
    billing_payment_day: [],
    billing_due_type: [],

    contacts: [],
    deliveries: [],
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
      await customerStore({
        ...storeForm,
        contacts: storeForm.contacts.map(({ clientId, ...contact }) => contact),
        deliveries: storeForm.deliveries.map(({ clientId, ...delivery }) => delivery),
      });

      navigate("/customer");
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
        setError("取引先登録に失敗しました");
      }
    }
  };

  return {
    storeForm,
    handleChange,
    error,
    errors,
    handleSubmit,
    handleContactChange,
    handleDeliveryChange,
    handleAddContact,
    handleRemoveContact,
    handleAddDelivery,
    handleRemoveDelivery,
    isSubmitting,
  };
};
