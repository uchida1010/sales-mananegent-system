import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";

import {
  type CustomerIndexParams,
  type CustomerContactResource,
} from "~/api/salesManagementSystem";

export type CustomerContactSearchForm = {
  keyword: string;
  id: string;
  customerName: string;
  email: string;
  telMobile: string;
  activeOnly: boolean;
};

export type CustomerContactSearchParams = CustomerContactSearchForm & {
  page: number;
};

export const parseCustomerContactSearchParams = (
  searchParams: URLSearchParams,
): CustomerContactSearchParams => ({
  keyword: searchParams.get("keyword") || "",
  id: searchParams.get("id") || "",
  customerName: searchParams.get("customerName") || "",
  email: searchParams.get("email") || "",
  telMobile: searchParams.get("telMobile") || "",
  activeOnly: searchParams.get("activeOnly") === "1",
  page: Number(searchParams.get("page") || "1"),
});

export const toSearchForm = (params: CustomerContactSearchParams): CustomerContactSearchForm => ({
  keyword: params.keyword,
  id: params.id,
  customerName: params.customerName,
  email: params.email,
  telMobile: params.telMobile,
  activeOnly: params.activeOnly,
});

export const buildCustomerContactIndexParams = (
  params: CustomerContactSearchParams,
): CustomerIndexParams => ({
  ...(params.keyword && { keyword: params.keyword }),
  ...(params.id && { id: Number(params.id) }),
  ...(params.customerName && { customerName: params.customerName }),
  ...(params.email && { email: params.email }),
  ...(params.telMobile && { telMobile: params.telMobile }),
  ...(params.activeOnly && { activeOnly: "1" }),
  page: String(params.page),
});

export const buildSearchParams = (searchForm: CustomerContactSearchForm, page: number) => ({
  ...(searchForm.keyword && { keyword: searchForm.keyword }),
  ...(searchForm.id && { id: searchForm.id }),
  ...(searchForm.customerName && { customerName: searchForm.customerName }),
  ...(searchForm.email && { email: searchForm.email }),
  ...(searchForm.telMobile && { telMobile: searchForm.telMobile }),
  ...(searchForm.activeOnly && { activeOnly: "1" }),
  page: String(page),
});

export type CustomerContactSearchData = {
  customerContacts: CustomerContactResource[];
  page: number;
  totalPages: number;
  searchForm: CustomerContactSearchForm;
};

export const useCustomerContactSearch = ({
  customerContacts,
  page,
  totalPages,
  searchForm: initialForm,
}: CustomerContactSearchData) => {
  const [searchForm, setSearchForm] = useState<CustomerContactSearchForm>(initialForm);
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
      customerName: "",
      email: "",
      telMobile: "",
      activeOnly: false,
    });

    setSearchParams({});
  };

  useEffect(() => {
    setSearchForm({
      keyword: searchParams.get("keyword") ?? "",
      id: searchParams.get("id") ?? "",
      customerName: searchParams.get("customerName") ?? "",
      email: searchParams.get("email") ?? "",
      telMobile: searchParams.get("telMobile") ?? "",
      activeOnly: searchParams.get("activeOnly") === "1",
    });
  }, [searchParams]);

  return {
    customerContacts,
    searchForm,
    setSearchForm,
    page,
    totalPages,
    handleSearch,
    handlePageChange,
    clearSearch,
  };
};
