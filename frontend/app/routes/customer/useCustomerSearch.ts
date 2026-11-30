import { useState } from "react";
import { useSearchParams } from "react-router";

import {
  type CustomerIndexParams,
  type CustomerResource,
  type UserResource,
  type LeadSourceResource,
} from "~/api/salesManagementSystem";

export type CustomerSearchForm = {
  keyword: string;
  id: string;
  address: string;
  email: string;
  telFax: string;
  personInChargeId: string;
  leadSourceId: string;
};

export type CustomerSearchParams = CustomerSearchForm & {
  page: number;
};

export const parseCustomerSearchParams = (searchParams: URLSearchParams): CustomerSearchParams => ({
  keyword: searchParams.get("keyword") || "",
  id: searchParams.get("id") || "",
  address: searchParams.get("address") || "",
  email: searchParams.get("email") || "",
  telFax: searchParams.get("telFax") || "",
  personInChargeId: searchParams.get("personInChargeId") || "",
  leadSourceId: searchParams.get("leadSourceId") || "",
  page: Number(searchParams.get("page") || "1"),
});

export const toSearchForm = (params: CustomerSearchParams): CustomerSearchForm => ({
  keyword: params.keyword,
  id: params.id,
  address: params.address,
  email: params.email,
  telFax: params.telFax,
  personInChargeId: params.personInChargeId,
  leadSourceId: params.leadSourceId,
});

export const buildCustomerIndexParams = (params: CustomerSearchParams): CustomerIndexParams => ({
  ...(params.keyword && { keyword: params.keyword }),
  ...(params.id && { id: Number(params.id) }),
  ...(params.address && { address: params.address }),
  ...(params.email && { email: params.email }),
  ...(params.telFax && { telFax: params.telFax }),
  ...(params.personInChargeId && { personInChargeId: Number(params.personInChargeId) }),
  ...(params.leadSourceId && { leadSourceId: Number(params.leadSourceId) }),
  page: String(params.page),
});

export const buildSearchParams = (searchForm: CustomerSearchForm, page: number) => ({
  ...(searchForm.keyword && { keyword: searchForm.keyword }),
  ...(searchForm.id && { id: searchForm.id }),
  ...(searchForm.address && { address: searchForm.address }),
  ...(searchForm.email && { email: searchForm.email }),
  ...(searchForm.telFax && { telFax: searchForm.telFax }),
  ...(searchForm.personInChargeId && { personInChargeId: searchForm.personInChargeId }),
  ...(searchForm.leadSourceId && { leadSourceId: searchForm.leadSourceId }),
  page: String(page),
});

export type CustomerSearchData = {
  customers: CustomerResource[];
  users: UserResource[];
  leadSources: LeadSourceResource[];
  page: number;
  totalPages: number;
  searchForm: CustomerSearchForm;
};

export const useCustomerSearch = ({
  customers,
  users,
  leadSources,
  page,
  totalPages,
  searchForm: initialForm,
}: CustomerSearchData) => {
  const [searchForm, setSearchForm] = useState<CustomerSearchForm>(initialForm);
  const [searchParams, setSearchParams] = useSearchParams();

  const handleSearch = () => {
    setSearchParams(buildSearchParams(searchForm, 1));
  };

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);

    params.set("page", String(newPage));

    setSearchParams(params);
  };

  const clearSearch = () => {
    setSearchForm({
      keyword: "",
      id: "",
      address: "",
      email: "",
      telFax: "",
      personInChargeId: "",
      leadSourceId: "",
    });

    setSearchParams({});
  };

  return {
    customers,
    users,
    leadSources,
    searchForm,
    setSearchForm,
    page,
    totalPages,
    handleSearch,
    handlePageChange,
    clearSearch,
  };
};
