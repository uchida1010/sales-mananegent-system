import { useState } from "react";
import { useSearchParams } from "react-router";

import { type CustomerIndexParams, type CustomerResource } from "~/api/salesManagementSystem";

export type CustomerSearchForm = {
  keyword: string;
  id: string;
  address: string;
  email: string;
  teLFax: string;
  personInCharge: string;
  leadSource: string;
};

export type CustomerSearchParams = CustomerSearchForm & {
  page: number;
};

export const parseCustomerSearchParams = (searchParams: URLSearchParams): CustomerSearchParams => ({
  keyword: searchParams.get("keyword") || "",
  id: searchParams.get("id") || "",
  address: searchParams.get("address") || "",
  email: searchParams.get("email") || "",
  teLFax: searchParams.get("teLFax") || "",
  personInCharge: searchParams.get("personInCharge") || "",
  leadSource: searchParams.get("leadSource") || "",
  page: Number(searchParams.get("page") || "1"),
});

export const toSearchForm = (params: CustomerSearchParams): CustomerSearchForm => ({
  keyword: params.keyword,
  id: params.id,
  address: params.address,
  email: params.email,
  teLFax: params.teLFax,
  personInCharge: params.personInCharge,
  leadSource: params.leadSource,
});

export const buildCustomerIndexParams = (params: CustomerSearchParams): CustomerIndexParams => ({
  ...(params.keyword && { keyword: params.keyword }),
  ...(params.id && { id: Number(params.id) }),
  ...(params.address && { address: params.address }),
  ...(params.email && { email: params.email }),
  ...(params.teLFax && { teLFax: params.teLFax }),
  ...(params.personInCharge && { roleId: params.personInCharge }),
  ...(params.leadSource && { roleId: params.leadSource }),
  page: String(params.page),
});

export const buildSearchParams = (searchForm: CustomerSearchForm, page: number) => ({
  ...(searchForm.keyword && { keyword: searchForm.keyword }),
  ...(searchForm.id && { id: searchForm.id }),
  ...(searchForm.address && { address: searchForm.address }),
  ...(searchForm.email && { email: searchForm.email }),
  ...(searchForm.teLFax && { teLFax: searchForm.teLFax }),
  ...(searchForm.personInCharge && { personInCharge: searchForm.personInCharge }),
  ...(searchForm.leadSource && { leadSource: searchForm.leadSource }),
  page: String(page),
});

export type CustomerSearchData = {
  customers: CustomerResource[];
  page: number;
  totalPages: number;
  searchForm: CustomerSearchForm;
};

export const useCustomerSearch = ({
  customers,
  page,
  totalPages,
  searchForm: initialForm,
}: CustomerSearchData) => {
  const [searchForm, setSearchForm] = useState<CustomerSearchForm>(initialForm);
  const [, setSearchParams] = useSearchParams();

  const handleSearch = () => {
    setSearchParams(buildSearchParams(searchForm, 1));
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams(buildSearchParams(searchForm, newPage));
  };

  const clearSearch = () => {
    setSearchParams({});
  };

  return {
    customers,
    searchForm,
    setSearchForm,
    page,
    totalPages,
    handleSearch,
    handlePageChange,
    clearSearch,
  };
};
