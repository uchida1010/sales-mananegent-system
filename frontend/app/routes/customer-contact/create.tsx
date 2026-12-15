import "../../app.css";
import { DoubleNavbar } from "../../components/DoubleNavbar";
import { useCustomerContactCreate } from "./useCustomerContactCreate";
import CustomerSelectModal, {
  type SelectableCustomer,
} from "../../components/modals/CustomerSelectModal";
import { useState } from "react";

export function meta() {
  return [
    { title: "連絡先登録ページ" },
    { name: "description", content: "Customer Contact Create Page" },
  ];
}

export default function CostomerContactCreate() {
  const { storeForm, handleChange, error, errors, handleSubmit, isSubmitting } =
    useCustomerContactCreate();

  const [selectedCustomer, setSelectedCustomer] = useState<SelectableCustomer | null>(null);

  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);

  return (
    <>
      <div className="flex md:flex-row bg-gray-100">
        <DoubleNavbar />
        <main className="flex-1 p-6">
          <h1 className="font-bold"> 連絡先登録</h1>
          <div className="flex gap-4 mt-2">
            <form
              className="flex w-full max-w-2xl flex-col gap-4 mt-2 rounded-lg border border-gray-200 bg-white p-6"
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
            >
              {error && (
                <div className="mt-2 rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-600">
                  {error}
                </div>
              )}
              <div className="flex flex-col">
                <div className="mb-1 text-sm font-medium text-gray-600">
                  所属取引先名
                  <span className="ml-2 rounded bg-red-500 px-1.5 py-0.5 text-xs font-semibold text-white">
                    必須
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-80 items-center rounded-md border border-gray-300 bg-gray-200 px-3 text-sm">
                    {selectedCustomer?.name ?? ""}
                  </div>

                  <button
                    type="button"
                    aria-label="取引先を検索する"
                    onClick={() => setIsCustomerModalOpen(true)}
                    className="flex h-9 items-center justify-center rounded-md border border-gray-300 bg-gray-100 px-3 text-slate-700 hover:bg-gray-200"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="M3 5h7M3 10h4M3 15h9M3 20h12" />
                      <circle cx="15" cy="8" r="5" />
                      <path d="m19 12 4 4" />
                    </svg>
                  </button>
                </div>

                <CustomerSelectModal
                  isOpen={isCustomerModalOpen}
                  onClose={() => setIsCustomerModalOpen(false)}
                  onSelect={(customer) => {
                    setSelectedCustomer(customer);
                    handleChange("customer_id", customer.id);
                    setIsCustomerModalOpen(false);
                  }}
                />

                {errors.customer_id?.[0] && (
                  <div className="mt-1 text-sm text-red-500">{errors.customer_id[0]}</div>
                )}
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-gray-600" htmlFor="name">
                  <div className="text-sm font-medium ">
                    名前
                    <span className="ml-2 rounded bg-red-500 px-1.5 py-0.5 text-xs font-semibold text-white">
                      必須
                    </span>
                  </div>
                </label>
                <input
                  id="name"
                  type="text"
                  value={storeForm.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm
                            outline-none placeholder:text-gray-400
                            focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />

                {errors.name?.[0] && (
                  <div className="mt-1 text-sm text-red-500">{errors.name[0]}</div>
                )}
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-gray-600" htmlFor="name_kana">
                  <div className="text-sm font-medium ">よみがな</div>
                </label>
                <input
                  id="name_kana"
                  type="text"
                  value={storeForm.name_kana ?? ""}
                  onChange={(e) => handleChange("name_kana", e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm
                            outline-none placeholder:text-gray-400
                            focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />

                {errors.name_kana?.[0] && (
                  <div className="mt-1 text-sm text-red-500">{errors.name_kana[0]}</div>
                )}
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-gray-600" htmlFor="tel">
                  <div className="text-sm font-medium ">電話番号</div>
                </label>
                <input
                  id="tel"
                  type="tel"
                  value={storeForm.tel ?? ""}
                  onChange={(e) => handleChange("tel", e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm
                            outline-none placeholder:text-gray-400
                            focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
                {errors.tel?.[0] && (
                  <div className="mt-1 text-sm text-red-500">{errors.tel[0]}</div>
                )}
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-gray-600" htmlFor="mobile">
                  <div className="text-sm font-medium ">携帯番号</div>
                </label>
                <input
                  id="mobile"
                  type="tel"
                  value={storeForm.mobile ?? ""}
                  onChange={(e) => handleChange("mobile", e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm
                            outline-none placeholder:text-gray-400
                            focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
                {errors.mobile?.[0] && (
                  <div className="mt-1 text-sm text-red-500">{errors.mobile[0]}</div>
                )}
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-gray-600" htmlFor="role">
                  <div className="text-sm font-medium ">役割</div>
                </label>
                <input
                  id="role"
                  type="text"
                  value={storeForm.role ?? ""}
                  onChange={(e) => handleChange("role", e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm
                            outline-none placeholder:text-gray-400
                            focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
                {errors.role?.[0] && (
                  <div className="mt-1 text-sm text-red-500">{errors.role[0]}</div>
                )}
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-gray-600" htmlFor="position">
                  <div className="text-sm font-medium ">役職</div>
                </label>
                <input
                  id="position"
                  type="text"
                  value={storeForm.position ?? ""}
                  onChange={(e) => handleChange("position", e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm
                            outline-none placeholder:text-gray-400
                            focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
                {errors.position?.[0] && (
                  <div className="mt-1 text-sm text-red-500">{errors.position[0]}</div>
                )}
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-gray-600" htmlFor="email">
                  <div className="text-sm font-medium ">メールアドレス</div>
                </label>
                <input
                  id="email"
                  type="email"
                  value={storeForm.email ?? ""}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm
                            outline-none placeholder:text-gray-400
                            focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
                {errors.email?.[0] && (
                  <div className="mt-1 text-sm text-red-500">{errors.email[0]}</div>
                )}
              </div>

              <div className="flex flex-col">
                <div className="mb-1 text-sm font-medium text-gray-600">有効状態</div>

                <label htmlFor="is_active" className="flex h-9 items-center gap-2 text-sm">
                  <input
                    id="is_active"
                    name="is_active"
                    type="checkbox"
                    checked={storeForm.is_active ?? true}
                    onChange={(e) => handleChange("is_active", e.target.checked)}
                    className="h-4 w-4 accent-blue-600"
                  />
                  有効
                </label>
                {errors.is_active?.[0] && (
                  <div className="mt-1 text-sm text-red-500">{errors.is_active[0]}</div>
                )}
              </div>
              <div className="flex flex-col">
                <label className="mb-1 text-gray-600" htmlFor="remarks">
                  <div className="text-sm font-medium">備考</div>
                </label>
                <textarea
                  id="remarks"
                  name="remarks"
                  rows={3}
                  maxLength={1000}
                  value={storeForm.remarks ?? ""}
                  onChange={(e) => handleChange("remarks", e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                     outline-none placeholder:text-gray-400
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />
                {errors.remarks?.[0] && (
                  <div className="mt-1 text-sm text-red-500">{errors.remarks[0]}</div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-fit rounded-md bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white
                         shadow-sm transition
                         hover:bg-blue-700 hover:shadow-md
                         active:bg-blue-800 active:shadow-sm"
              >
                {isSubmitting ? "登録中..." : "登録"}
              </button>
            </form>
          </div>
        </main>
      </div>
    </>
  );
}
