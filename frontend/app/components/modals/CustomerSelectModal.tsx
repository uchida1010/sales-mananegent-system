import { useState, useEffect } from "react";
import { customerIndex } from "~/api/salesManagementSystem";
import type { CustomerResource } from "~/api/salesManagementSystem";

export type SelectableCustomer = {
  id: number;
  name: string;
};

type CustomerSelectModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (customer: SelectableCustomer) => void;
};

export default function CustomerSelectModal({
  isOpen,
  onClose,
  onSelect,
}: CustomerSelectModalProps) {
  const [keyword, setKeyword] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");

  const [customers, setCustomers] = useState<CustomerResource[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    let cancelled = false;

    const fetchCustomers = async () => {
      setIsLoading(true);
      setError("");
      setCustomers([]);

      try {
        const response = await customerIndex(searchKeyword ? { keyword: searchKeyword } : {});

        if (!cancelled) {
          setCustomers(response.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError("取引先情報の取得に失敗しました。");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchCustomers();

    return () => {
      cancelled = true;
    };
  }, [isOpen, searchKeyword]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="customer-modal-title"
        className="flex h-[90vh] w-[95vw] max-w-6xl flex-col overflow-hidden rounded-lg bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-gray-300 px-5 py-3">
          <h2 id="customer-modal-title" className="text-lg font-bold">
            取引先 呼び出し
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="閉じる"
            className="rounded-md border border-gray-300 bg-gray-200 px-4 py-1.5 text-sm hover:bg-gray-300"
          >
            ×
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-5 p-5">
          <div className="relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500"
              aria-hidden="true"
            >
              <circle cx="10" cy="10" r="6" />
              <path d="m15 15 5 5" />
            </svg>

            <input
              type="text"
              aria-label="取引先検索"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  setSearchKeyword(keyword.trim());
                }
              }}
              placeholder="取引先名、よみがなで検索（Enter）"
              className="w-full rounded-md border border-gray-300 py-2.5 pl-10 pr-3 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div className="min-h-0 flex-1 overflow-auto rounded-md border border-gray-300">
            <table className="w-full border-separate border-spacing-0 text-sm">
              <thead className="sticky top-0 z-10 bg-gray-300 text-gray-800">
                <tr>
                  <th className="w-24 border-b border-r border-gray-200 px-4 py-3"></th>

                  <th className="w-24 border-b border-r border-gray-200 px-4 py-3 text-left">No</th>

                  <th className="w-72 border-b border-r border-gray-200 px-4 py-3 text-left">
                    取引先名
                  </th>

                  <th className="border-b border-gray-200 px-4 py-3 text-left">住所</th>
                </tr>
              </thead>

              <tbody>
                {isLoading && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                      読み込み中...
                    </td>
                  </tr>
                )}

                {error && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-red-600">
                      {error}
                    </td>
                  </tr>
                )}

                {!isLoading &&
                  !error &&
                  customers.map((customer) => (
                    <tr key={customer.id} className="hover:bg-sky-50">
                      <td className="border-b border-r border-gray-300 px-4 py-2 text-center">
                        <button
                          type="button"
                          onClick={() =>
                            onSelect({
                              id: customer.id,
                              name: customer.name,
                            })
                          }
                          className="whitespace-nowrap rounded-md border border-gray-300 bg-gray-200 px-4 py-1.5 text-sm text-slate-700 hover:bg-gray-300"
                        >
                          選択
                        </button>
                      </td>

                      <td className="border-b border-r border-gray-300 px-4 py-3">{customer.id}</td>

                      <td className="border-b border-r border-gray-300 px-4 py-3">
                        {customer.name}
                      </td>

                      <td className="border-b border-gray-300 px-4 py-3">
                        {customer.address ?? ""}
                      </td>
                    </tr>
                  ))}

                {!isLoading && !error && customers.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                      該当する取引先がありません。
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
