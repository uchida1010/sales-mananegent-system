import "../../app.css";
import { DoubleNavbar } from "../../components/DoubleNavbar";
import { Pagination } from "@mantine/core";
import { IconFileText } from "@tabler/icons-react";
import type { Route } from "./+types/index";
import { customerContactIndex } from "~/api/salesManagementSystem";
import { useNavigate, redirect } from "react-router";
import Axios from "axios";
import {
  buildCustomerContactIndexParams,
  parseCustomerContactSearchParams,
  toSearchForm,
  useCustomerContactSearch,
  type CustomerContactSearchData,
} from "./useCustomerContactSearch";

export function meta() {
  return [
    { title: "連絡先一覧ページ" },
    { name: "description", content: "Customer Contact Index Page" },
  ];
}

export async function clientLoader({
  request,
}: Route.ClientLoaderArgs): Promise<CustomerContactSearchData & { searchKey: string }> {
  const url = new URL(request.url);
  const searchParams = parseCustomerContactSearchParams(url.searchParams);

  try {
    const [customerContactResponse] = await Promise.all([
      customerContactIndex(buildCustomerContactIndexParams(searchParams)),
    ]);

    return {
      searchKey: url.search,
      searchForm: toSearchForm(searchParams),
      page: searchParams.page,
      totalPages: customerContactResponse.meta.last_page,
      customerContacts: customerContactResponse.data,
    };
  } catch (error) {
    if (Axios.isAxiosError(error) && error.response?.status === 401) {
      throw redirect("/login");
    }

    throw error;
  }
}

export default function CustomerContactIndex({
  loaderData,
}: {
  loaderData: Awaited<ReturnType<typeof clientLoader>>;
}) {
  const {
    customerContacts,
    searchForm,
    setSearchForm,
    page,
    totalPages,
    handleSearch,
    handlePageChange,
    clearSearch,
  } = useCustomerContactSearch(loaderData);

  const navigate = useNavigate();

  return (
    <>
      <div className="flex min-h-screen bg-gray-100">
        <DoubleNavbar />
        <main className="flex min-w-0 flex-1 flex-col p-6">
          <h1 className="font-bold"> 連絡先一覧</h1>
          <div className="flex gap-4 mt-2">
            <button
              onClick={() => navigate("/customer-contact/create")}
              className="bg-blue-500 text-white px-3 py-1 rounded-sm
                    hover:bg-blue-600 active:bg-blue-700 transition-colors"
            >
              <div className="text-sm">新規登録</div>
            </button>
            <input
              type="search"
              placeholder="名前、よみがなで検索"
              value={searchForm.keyword}
              onChange={(e) =>
                setSearchForm({
                  ...searchForm,
                  keyword: e.target.value,
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              className="w-52 rounded-sm border border-gray-300 bg-white px-3 py-1 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 placeholder:text-sm"
            />
          </div>

          <form
            className="rounded-lg border border-gray-200 bg-white p-4 mt-2"
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
          >
            <div className="flex flex-wrap gap-4">
              <div className="flex flex-col">
                <label className="mb-1 text-gray-600" htmlFor="id">
                  <div className="text-sm font-medium ">連絡先ID</div>
                </label>
                <input
                  id="id"
                  type="number"
                  placeholder="0"
                  value={searchForm.id}
                  onChange={(e) =>
                    setSearchForm({
                      ...searchForm,
                      id: e.target.value,
                    })
                  }
                  className="w-20 rounded-md border border-gray-300 px-3 py-1 text-sm
                placeholder:text-sm placeholder:text-gray-400
                focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-sm font-medium text-gray-600" htmlFor="customerName">
                  <div className="text-sm font-medium">所属取引先名</div>
                </label>
                <input
                  id="customerName"
                  type="text"
                  value={searchForm.customerName}
                  onChange={(e) =>
                    setSearchForm({
                      ...searchForm,
                      customerName: e.target.value,
                    })
                  }
                  className="w-64 rounded-md border border-gray-300 px-3 py-1 text-sm
                placeholder:text-sm placeholder:text-gray-400
                focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-sm font-medium text-gray-600" htmlFor="email">
                  <div className="text-sm font-medium">E-mail</div>
                </label>
                <input
                  id="email"
                  type="search"
                  placeholder="example@company.com"
                  value={searchForm.email}
                  onChange={(e) =>
                    setSearchForm({
                      ...searchForm,
                      email: e.target.value,
                    })
                  }
                  className="w-64 rounded-md border border-gray-300 px-3 py-1 text-sm
                placeholder:text-sm placeholder:text-gray-400
             focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-sm font-medium text-gray-600" htmlFor="telMobile">
                  <div className="text-sm font-medium">TEL/携帯番号</div>
                </label>
                <input
                  id="telMobile"
                  type="text"
                  placeholder="123-456-789"
                  value={searchForm.telMobile}
                  onChange={(e) =>
                    setSearchForm({
                      ...searchForm,
                      telMobile: e.target.value,
                    })
                  }
                  className="w-48 rounded-md border border-gray-300 px-3 py-1 text-sm
             placeholder:text-sm placeholder:text-gray-400
             focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>
              <div className="flex gap-2 pt-6">
                <input
                  id="active-only"
                  type="checkbox"
                  checked={searchForm.activeOnly}
                  onChange={(e) =>
                    setSearchForm({
                      ...searchForm,
                      activeOnly: e.target.checked,
                    })
                  }
                  className="h-4 w-4 border-gray-300 text-blue-600 focus:ring-blue-400"
                />
                <label className="text-gray-700" htmlFor="active-only">
                  <div className="text-sm font-medium ">有効状態のみ</div>
                </label>
              </div>
            </div>
            <div className="pt-6">
              <button
                type="submit"
                className="rounded-sm bg-blue-500 px-5 py-1 font-semibold text-white
             hover:bg-blue-600 transition"
              >
                <div className="text-sm">検索</div>
              </button>
              <button
                type="button"
                className="rounded-sm border border-gray-300 px-5 py-1 text-sm text-gray-700 ml-2
         hover:bg-gray-100 transition"
                onClick={clearSearch}
              >
                <div className="text-sm">クリア</div>
              </button>
            </div>
          </form>

          <div className="mt-2 flex min-h-[560px] w-full flex-1 flex-col rounded-lg border border-gray-50 bg-white">
            <div className="flex-1">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-gray-200 text-gray-600 border-b border-gray-200">
                  <tr className="divide-x divide-white">
                    <th className="w-16 px-4 py-3 font-semibold">操作</th>
                    <th className="w-16 px-4 py-3 font-semibold">ID</th>
                    <th className="px-4 px-4 py-3 font-semibold">名前</th>
                    <th className="px-4 px-4 py-3 font-semibold">所属取引先名</th>
                    <th className="w-63 px-4 py-3 font-semibold">電話番号/携帯番号</th>
                    <th className="px-4 py-3 font-semibold">役割</th>
                    <th className="px-1 py-3 font-semibold">有効状態</th>
                  </tr>
                </thead>

                <tbody className="divide-x divide-gray-200">
                  {customerContacts.map((customerContact) => (
                    <tr
                      key={customerContact.id}
                      className="hover:bg-gray-50 divide-x divide-gray-200"
                    >
                      <td className="px-4 py-3 text-left">
                        <button
                          type="button"
                          className="cursor-pointer text-gray-600 hover:text-blue-600"
                          aria-label="取引先詳細"
                        >
                          <IconFileText size={18} />
                        </button>
                      </td>
                      <td className="px-4 py-3 text-left">{customerContact.id}</td>
                      <td className="px-4 py-3">{customerContact.name}</td>
                      <td>{customerContact.customer?.name ?? "未設定"}</td>
                      <td className="px-4 py-3">
                        {customerContact.tel} / {customerContact.mobile}
                      </td>
                      <td className="px-4 py-3">{customerContact.role}</td>
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={Boolean(customerContact.is_active)}
                          readOnly
                          tabIndex={-1}
                          className="h-4 w-4 accent-blue-600 pointer-events-none"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-auto flex flex-col items-center gap-3 border-t border-gray-100 bg-white px-4 py-5">
              <Pagination
                total={totalPages}
                value={page}
                onChange={handlePageChange}
                siblings={1}
                boundaries={1}
                withEdges
              />

              <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-gray-600 shadow-sm">
                <span className="font-medium text-gray-800">{page}</span>
                <span>ページ目</span>
                <span className="text-gray-300">/</span>
                <span>全</span>
                <span className="font-medium text-gray-800">{totalPages}</span>
                <span>ページ</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
