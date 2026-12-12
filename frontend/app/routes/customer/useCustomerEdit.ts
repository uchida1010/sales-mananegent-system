import { useState, useRef, useEffect } from "react";

import {
  customerUpdate,
  type CustomerUpdateRequest,
  type CustomerUpdateRequestContactsItem,
  type CustomerUpdateRequestDeliveriesItem,
  customerShow,
  customerDestroy,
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

export type CustomerEditContactForm = CustomerUpdateRequestContactsItem & {
  clientId: string;
};

export type CustomerEditDeliveryForm = CustomerUpdateRequestDeliveriesItem & {
  clientId: string;
};

export type CustomerEditForm = Omit<CustomerUpdateRequest, "contacts" | "deliveries"> & {
  contacts: CustomerEditContactForm[];
  deliveries: CustomerEditDeliveryForm[];
};

export type ValidationErrorResponse = {
  message: string;
  errors: ValidationErrors;
};

export const useCustomerEdit = (customerId: number) => {
  const [updateForm, setUpdateForm] = useState<CustomerEditForm>({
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
    setUpdateForm((prev) => ({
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
    setUpdateForm((prev) => ({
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
    setUpdateForm((prev) => ({
      ...prev,
      contacts: prev.contacts?.filter((_, i) => i !== index),
    }));
  };

  const handleRemoveDelivery = (index: number) => {
    setUpdateForm((prev) => ({
      ...prev,
      deliveries: prev.deliveries?.filter((_, i) => i !== index),
    }));
  };

  const handleChange = (
    key: keyof CustomerEditForm,
    value: CustomerEditForm[keyof CustomerEditForm],
  ) => {
    setUpdateForm({
      ...updateForm,
      [key]: value,
    });
  };

  const handleContactChange = (
    index: number,
    key: keyof NonNullable<CustomerEditForm["contacts"]>[number],
    value: string | number | boolean | null,
  ) => {
    setUpdateForm((prev) => ({
      ...prev,
      contacts: prev.contacts?.map((contact, i) =>
        i === index ? { ...contact, [key]: value } : contact,
      ),
    }));
  };

  const handleDeliveryChange = (
    index: number,
    key: keyof NonNullable<CustomerEditForm["deliveries"]>[number],
    value: string | null,
  ) => {
    setUpdateForm((prev) => ({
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
      await customerUpdate(customerId, {
        ...updateForm,
        contacts: updateForm.contacts.map(({ clientId, ...contact }) => contact),
        deliveries: updateForm.deliveries.map(({ clientId, ...delivery }) => delivery),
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
        setError("取引先更新に失敗しました");
      }
    }
  };

  const fetchCustomer = async () => {
    setError("");

    if (!Number.isInteger(customerId) || customerId <= 0) {
      return;
    }

    try {
      const response = await customerShow(customerId);
      const customer = response.data;

      const leadSourceId = customer.lead_source?.id;

      if (leadSourceId == null) {
        setError("リード獲得元が取得できませんでした");
        return;
      }

      setUpdateForm({
        name: customer.name,
        name_kana: customer.name_kana ?? "",
        short_name: customer.short_name ?? "",
        address: customer.address ?? "",
        tel: customer.tel ?? "",
        fax: customer.fax ?? "",
        person_in_charge_id: customer.person_in_charge?.id ?? null,
        lead_source_id: leadSourceId,
        is_active: Boolean(customer.is_active),
        remarks: customer.remarks ?? "",

        payment_type: customer.payment_type,
        payment_closing_day: customer.payment_closing_day,
        payment_month: customer.payment_month,
        payment_day: customer.payment_day,
        payment_due_type: customer.payment_due_type,

        billing_type: customer.billing_type,
        billing_closing_day: customer.billing_closing_day,
        billing_payment_month: customer.billing_payment_month,
        billing_payment_day: customer.billing_payment_day,
        billing_due_type: customer.billing_due_type,

        contacts: (customer.contacts ?? []).map((contact) => ({
          id: contact.id,
          clientId: crypto.randomUUID(),
          name: contact.name,
          tel: contact.tel ?? "",
          mobile: contact.mobile ?? "",
          email: contact.email ?? "",
          role: contact.role ?? "",
          position: contact.position ?? "",
          is_active: Boolean(contact.is_active),
          remarks: contact.remarks ?? "",
        })),

        deliveries: (customer.deliveries ?? []).map((delivery) => ({
          id: delivery.id,
          clientId: crypto.randomUUID(),
          name: delivery.name,
          contact_name: delivery.contact_name ?? "",
          address: delivery.address ?? "",
          tel: delivery.tel ?? "",
          remarks: delivery.remarks ?? "",
        })),
      });
    } catch (err) {
      if (Axios.isAxiosError(err) && err.response?.status === 401) {
        return;
      }

      setError("取引先情報の取得に失敗しました");
    }
  };

  useEffect(() => {
    fetchCustomer();
  }, [customerId]);

  const handleDelete = async () => {
    if (!customerId) {
      return;
    }

    const confirmed = window.confirm("本当に取引先を削除しますか？");

    if (!confirmed) {
      return;
    }

    try {
      await customerDestroy(customerId);

      navigate("/customer");
    } catch (err) {
      if (Axios.isAxiosError(err) && err.response?.status === 401) {
        return;
      }
      setError("取引先の削除に失敗しました");
    }
  };

  return {
    updateForm,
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
    handleDelete,
  };
};
