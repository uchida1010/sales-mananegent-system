import "../../app.css";
import { DoubleNavbar } from "../../components/DoubleNavbar";
import { Pagination } from "@mantine/core";
import type { Route } from "./+types/index";
import { customerIndex, leadSourcesIndex, userIndex } from "~/api/salesManagementSystem";
import { useNavigate, redirect } from "react-router";
import { IconFileText } from "@tabler/icons-react";
import {
  buildCustomerIndexParams,
  parseCustomerSearchParams,
  toSearchForm,
  useCustomerSearch,
  type CustomerSearchData,
} from "./useCustomerSearch";
import Axios from "axios";

export function meta() {
  return [{ title: "取引先一覧ページ" }, { name: "description", content: "Customer Index Page" }];
}

export async function clientLoader({
  request,
}: Route.ClientLoaderArgs): Promise<CustomerSearchData & { searchKey: string }> {
  const url = new URL(request.url);
  const searchParams = parseCustomerSearchParams(url.searchParams);

  try {
    const [customersResponse, usersResponse, leadSourcesResource] = await Promise.all([
      customerIndex(buildCustomerIndexParams(searchParams)),
      userIndex(),
      leadSourcesIndex(),
    ]);

    return {
      searchKey: url.search,
      searchForm: toSearchForm(searchParams),
      page: searchParams.page,
      totalPages: customersResponse.meta.last_page,
      customers: customersResponse.data,
      users: usersResponse.data,
      leadSources: leadSourcesResource.data,
    };
  } catch (error) {
    if (Axios.isAxiosError(error) && error.response?.status === 401) {
      throw redirect("/login");
    }

    throw error;
  }
}

export default function CustomerIndex({
  loaderData,
}: {
  loaderData: Awaited<ReturnType<typeof clientLoader>>;
}) {
  const {
    customers,
    users,
    searchForm,
    setSearchForm,
    page,
    totalPages,
    handleSearch,
    handlePageChange,
    clearSearch,
    leadSources,
  } = useCustomerSearch(loaderData);

  const navigate = useNavigate();

  return (
    <>
      <div className="flex min-h-screen bg-gray-100">
        <DoubleNavbar />
        <main className="flex min-w-0 flex-1 flex-col p-6">
          <h1 className="font-bold"> 取引先一覧</h1>
          <div className="flex gap-4 mt-2">
            <button
              onClick={() => navigate("/customer/create")}
              className="bg-blue-500 text-white px-3 py-1 rounded-sm
                    hover:bg-blue-600 active:bg-blue-700 transition-colors"
            >
              <div className="text-sm">新規登録</div>
            </button>
            <input
              type="search"
              placeholder="取引先名、よみがなで検索"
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
                  <div className="text-sm font-medium ">取引先ID</div>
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
                <label className="mb-1 text-sm font-medium text-gray-600" htmlFor="address">
                  <div className="text-sm font-medium">住所</div>
                </label>
                <input
                  id="address"
                  type="text"
                  placeholder="0"
                  value={searchForm.address}
                  onChange={(e) =>
                    setSearchForm({
                      ...searchForm,
                      address: e.target.value,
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
                <label className="mb-1 text-sm font-medium text-gray-600" htmlFor="telFax">
                  <div className="text-sm font-medium">TEL/FAX</div>
                </label>
                <input
                  id="telFax"
                  type="text"
                  placeholder="123-456-789"
                  value={searchForm.telFax}
                  onChange={(e) =>
                    setSearchForm({
                      ...searchForm,
                      telFax: e.target.value,
                    })
                  }
                  className="w-48 rounded-md border border-gray-300 px-3 py-1 text-sm
             placeholder:text-sm placeholder:text-gray-400
             focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-gray-600" htmlFor="person-in-charge-id">
                  <div className="text-sm font-medium">担当</div>
                </label>

                <select
                  id="person-in-charge-id"
                  value={searchForm.personInChargeId}
                  onChange={(e) =>
                    setSearchForm({
                      ...searchForm,
                      personInChargeId: e.target.value,
                    })
                  }
                  className="w-48 rounded-md border border-gray-300 bg-white px-3 py-1 text-sm
         focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                >
                  <option value="">すべて</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-gray-600" htmlFor="lead-source-id">
                  <div className="text-sm font-medium">リード獲得元</div>
                </label>

                <select
                  id="lead-source-id"
                  value={searchForm.leadSourceId}
                  onChange={(e) =>
                    setSearchForm({
                      ...searchForm,
                      leadSourceId: e.target.value,
                    })
                  }
                  className="w-48 rounded-md border border-gray-300 bg-white px-3 py-1 text-sm
         focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                >
                  <option value="">すべて</option>
                  {leadSources.map((leadSource) => (
                    <option key={leadSource.id} value={leadSource.id}>
                      {leadSource.name}
                    </option>
                  ))}
                </select>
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
                    <th className="w-32 px-4 py-3 font-semibold">取引先ID</th>
                    <th className="w-64 px-4 py-3 font-semibold">取引先名</th>
                    <th className="w-72 px-4 py-3 font-semibold">住所</th>
                    <th className="px-4 py-3 font-semibold">担当</th>
                    <th className="px-4 py-3 font-semibold">リード獲得元</th>
                    <th className="px-4 py-3 font-semibold">受注回数</th>
                    <th className="px-4 py-3 font-semibold">発注回数</th>
                  </tr>
                </thead>

                <tbody className="divide-x divide-gray-200">
                  {customers.map((customer) => (
                    <tr key={customer.id} className="hover:bg-gray-50 divide-x divide-gray-200">
                      <td className="px-4 py-3 text-left">
                        <button
                          type="button"
                          onClick={() => navigate(`/customer/show/${customer.id}`)}
                          className="cursor-pointer text-gray-600 hover:text-blue-600"
                          aria-label="取引先詳細"
                        >
                          <IconFileText size={18} />
                        </button>
                      </td>
                      <td className="px-4 py-3 text-left">{customer.id}</td>
                      <td className="px-4 py-3">{customer.name}</td>
                      <td className="px-4 py-3">{customer.address}</td>
                      <td className="px-4 py-3">{customer.person_in_charge?.name}</td>
                      <td className="px-4 py-3">{customer.lead_source?.name}</td>
                      <td className="px-4 py-3">0</td>
                      <td className="px-4 py-3">0</td>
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
