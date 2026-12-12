import "../../app.css";
import { DoubleNavbar } from "../../components/DoubleNavbar";
import {
  customerShow,
  TermsType,
  ClosingDay,
  PaymentMonth,
  PaymentDay,
  DueType,
} from "~/api/salesManagementSystem";
import Axios from "axios";
import { redirect, useNavigate } from "react-router";
import type { Route } from "./+types/show";

const termsTypeLabels: Record<TermsType, string> = {
  closing: "締め請求",
  each_time: "都度請求",
};

const closingDayLabels: Record<ClosingDay, string> = {
  10: "10日",
  15: "15日",
  20: "20日",
  25: "25日",
  end_of_month: "月末",
};

const paymentMonthLabels: Record<PaymentMonth, string> = {
  next_month: "翌月",
  month_after_next: "翌々月",
};

const paymentDayLabels: Record<PaymentDay, string> = {
  5: "5日",
  10: "10日",
  15: "15日",
  20: "20日",
  25: "25日",
  end_of_month: "末日",
};

const dueTypeLabels: Record<DueType, string> = {
  advance: "前金",
  three_business_days: "3営業日",
  seven_business_days: "7営業日",
  immediate: "都度/即時",
};

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  try {
    const customerResponse = await customerShow(Number(params.id));

    return {
      customer: customerResponse.data,
    };
  } catch (error) {
    if (Axios.isAxiosError(error) && error.response?.status === 401) {
      throw redirect("/login");
    }

    throw error;
  }
}

export default function CustomerShow({
  loaderData,
}: {
  loaderData: Awaited<ReturnType<typeof clientLoader>>;
}) {
  const { customer } = loaderData;
  const navigate = useNavigate();

  return (
    <>
      <div className="flex md:flex-row bg-gray-100">
        <DoubleNavbar />
        <main className="flex-1 p-6">
          <div className="flex items-center gap-4">
            <h1 className="font-bold">取引先閲覧</h1>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate(`/customer/edit/${customer.id}`)}
                className="bg-blue-500 text-white px-3 py-1 rounded-sm
        hover:bg-blue-600 active:bg-blue-700 transition-colors"
              >
                <div className="text-sm">編集</div>
              </button>

              <button
                type="button"
                onClick={() => navigate("/customer")}
                className="bg-white text-black px-3 py-1 rounded-sm
    border border-gray-300
    hover:bg-gray-300 active:bg-gray-200 transition-colors"
              >
                <div className="text-sm">一覧へ戻る</div>
              </button>
            </div>
          </div>
          <div className="mt-2 flex gap-4">
            <div className="mt-2 flex w-full max-w-4xl flex-col gap-4">
              <section className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6">
                <h2 className="border-b border-gray-200 pb-2 font-bold">基本情報</h2>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="flex flex-col">
                    <div className="mb-1 text-gray-600">
                      <div className="text-sm font-medium">取引先名</div>
                    </div>
                    <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                      {customer.name}
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <div className="mb-1 text-gray-600">
                      <div className="text-sm font-medium">よみがな</div>
                    </div>
                    <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                      {customer.name_kana ?? ""}
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <div className="mb-1 text-gray-600">
                      <div className="text-sm font-medium">略称</div>
                    </div>
                    <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                      {customer.short_name ?? ""}
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <div className="mb-1 text-gray-600">
                      <div className="text-sm font-medium">営業担当者</div>
                    </div>
                    <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                      {customer.person_in_charge?.name ?? ""}
                    </div>
                  </div>

                  <div className="flex flex-col md:col-span-2">
                    <div className="mb-1 text-gray-600">
                      <div className="text-sm font-medium">住所</div>
                    </div>
                    <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                      {customer.address ?? ""}
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <div className="mb-1 text-gray-600">
                      <div className="text-sm font-medium">電話番号</div>
                    </div>
                    <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                      {customer.tel ?? ""}
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <div className="mb-1 text-gray-600">
                      <div className="text-sm font-medium">FAX番号</div>
                    </div>
                    <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                      {customer.fax ?? ""}
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <div className="mb-1 text-gray-600">
                      <div className="text-sm font-medium">リード獲得元</div>
                    </div>
                    <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                      {customer.lead_source?.name ?? ""}
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <div className="mb-1 text-sm font-medium text-gray-600">有効状態</div>

                    <div className="flex h-9 items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={Boolean(customer.is_active)}
                        readOnly
                        tabIndex={-1}
                        className="h-4 w-4 accent-blue-600 pointer-events-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-3">
                  <h3 className="mb-2 text-sm font-semibold text-gray-700">支払条件</h3>

                  <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
                    <div className="flex flex-col">
                      <div className="mb-1 text-xs text-gray-600">支払区分</div>
                      <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                        {customer.payment_type != null
                          ? termsTypeLabels[customer.payment_type]
                          : "未設定"}
                      </div>
                    </div>
                    {customer.payment_type === "closing" && (
                      <>
                        <div className="flex flex-col">
                          <div className="mb-1 text-xs text-gray-600">締日</div>
                          <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                            {customer.payment_closing_day != null
                              ? closingDayLabels[customer.payment_closing_day]
                              : "未設定"}
                          </div>
                        </div>

                        <div className="flex flex-col">
                          <div className="mb-1 text-xs text-gray-600">支払月</div>
                          <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                            {customer.payment_month != null
                              ? paymentMonthLabels[customer.payment_month]
                              : "未設定"}
                          </div>
                        </div>

                        <div className="flex flex-col">
                          <div className="mb-1 text-xs text-gray-600">支払日</div>
                          <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                            {customer.payment_day != null
                              ? paymentDayLabels[customer.payment_day]
                              : "未設定"}
                          </div>
                        </div>
                      </>
                    )}
                    {customer.payment_type === "each_time" && (
                      <div className="flex flex-col">
                        <div className="mb-1 text-xs text-gray-600">期限</div>
                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {customer.payment_due_type != null
                            ? dueTypeLabels[customer.payment_due_type]
                            : "未設定"}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-semibold text-gray-700">請求条件</h3>

                  <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
                    <div className="flex flex-col">
                      <div className="mb-1 text-xs text-gray-600">請求区分</div>
                      <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                        {customer.billing_type != null
                          ? termsTypeLabels[customer.billing_type]
                          : "未設定"}
                      </div>
                    </div>
                    {customer.billing_type === "closing" && (
                      <>
                        <div className="flex flex-col">
                          <div className="mb-1 text-xs text-gray-600">締日</div>
                          <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                            {customer.billing_closing_day != null
                              ? closingDayLabels[customer.billing_closing_day]
                              : "未設定"}
                          </div>
                        </div>

                        <div className="flex flex-col">
                          <div className="mb-1 text-xs text-gray-600">請求月</div>
                          <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                            {customer.billing_payment_month != null
                              ? paymentMonthLabels[customer.billing_payment_month]
                              : "未設定"}
                          </div>
                        </div>

                        <div className="flex flex-col">
                          <div className="mb-1 text-xs text-gray-600">請求日</div>
                          <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                            {customer.billing_payment_day != null
                              ? paymentDayLabels[customer.billing_payment_day]
                              : "未設定"}
                          </div>
                        </div>
                      </>
                    )}
                    {customer.billing_type === "each_time" && (
                      <div className="flex flex-col">
                        <div className="mb-1 text-xs text-gray-600">期限</div>
                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {customer.billing_due_type != null
                            ? dueTypeLabels[customer.billing_due_type]
                            : "未設定"}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col">
                  <div className="mb-1 text-gray-600">
                    <div className="text-sm font-medium">備考</div>
                  </div>
                  <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                    {customer.remarks ?? ""}
                  </div>
                </div>
              </section>

              <section className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6">
                <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                  <h2 className="font-bold">連絡先情報</h2>
                </div>

                {!customer.contacts?.length && (
                  <p className="text-sm text-gray-500">連絡先の登録がありません。</p>
                )}

                {customer.contacts?.map((contact, index) => (
                  <div
                    key={contact.id}
                    className="flex flex-col gap-4 rounded-md border border-gray-200 bg-gray-50 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-gray-700">
                        連絡先 {`${index + 1}`}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="flex flex-col">
                        <div className="mb-1 text-gray-600">
                          <div className="text-sm font-medium">名前</div>
                        </div>

                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {contact.name ?? ""}
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <div className="mb-1 text-gray-600">
                          <div className="text-sm font-medium">よみがな</div>
                        </div>

                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {contact.name_kana ?? ""}
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <div className="mb-1 text-gray-600">
                          <div className="text-sm font-medium">役職</div>
                        </div>

                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {contact.position ?? ""}
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <div className="mb-1 text-gray-600">
                          <div className="text-sm font-medium">役割</div>
                        </div>

                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {contact.role ?? ""}
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <div className="mb-1 text-gray-600">
                          <div className="text-sm font-medium">電話番号</div>
                        </div>

                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {contact.tel ?? ""}
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <div className="mb-1 text-gray-600">
                          <div className="text-sm font-medium">携帯番号</div>
                        </div>

                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {contact.mobile ?? ""}
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <div className="mb-1 text-gray-600">
                          <div className="text-sm font-medium">メールアドレス</div>
                        </div>

                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {contact.email ?? ""}
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <div className="mb-1 text-sm font-medium text-gray-600">有効状態</div>

                        <div className="flex h-9 items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={Boolean(contact.is_active)}
                            readOnly
                            tabIndex={-1}
                            className="h-4 w-4 accent-blue-600 pointer-events-none"
                          />
                          <span>有効</span>
                        </div>
                      </div>

                      <div className="flex flex-col md:col-span-2">
                        <div className="mb-1 text-gray-600">
                          <div className="text-sm font-medium">備考</div>
                        </div>

                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {contact.remarks ?? ""}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </section>

              <section className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6">
                <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                  <h2 className="font-bold">配送情報</h2>
                </div>
                {!customer.deliveries?.length && (
                  <p className="text-sm text-gray-500">配送情報の登録がありません。</p>
                )}
                {customer.deliveries?.map((delivery, index) => (
                  <div
                    key={delivery.id}
                    className="flex flex-col gap-4 rounded-md border border-gray-200 bg-gray-50 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-gray-700">
                        配送情報 {`${index + 1}`}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="flex flex-col">
                        <div className="mb-1 text-gray-600">
                          <div className="text-sm font-medium">出荷元・納品先名</div>
                        </div>

                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {delivery.name ?? ""}
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <div className="mb-1 text-gray-600">
                          <div className="text-sm font-medium">納品先担当者名</div>
                        </div>

                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {delivery?.contact_name ?? ""}
                        </div>
                      </div>

                      <div className="flex flex-col md:col-span-2">
                        <div className="mb-1 text-gray-600">
                          <div className="text-sm font-medium">住所</div>
                        </div>

                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {delivery?.address ?? ""}
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <div className="mb-1 text-gray-600">
                          <div className="text-sm font-medium">電話番号</div>
                        </div>

                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {delivery?.tel ?? ""}
                        </div>
                      </div>

                      <div className="flex flex-col md:col-span-2">
                        <div className="mb-1 text-gray-600">
                          <div className="text-sm font-medium">備考</div>
                        </div>

                        <div className="min-h-7 px-2 py-1 text-sm whitespace-pre-wrap break-words">
                          {delivery?.remarks ?? ""}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </section>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
