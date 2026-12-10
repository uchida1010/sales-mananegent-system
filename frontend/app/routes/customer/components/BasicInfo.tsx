import {
  type UserResource,
  type LeadSourceResource,
  type CustomerStoreRequest,
  TermsType,
  ClosingDay,
  PaymentMonth,
  PaymentDay,
  DueType,
} from "~/api/salesManagementSystem";
import type { ValidationErrors, CustomerCreateForm } from "../useCustomerCreate.ts";
import type { CustomerEditForm } from "../useCustomerEdit";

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

type BasicInfoProps = {
  users: UserResource[];
  leadSources: LeadSourceResource[];
  form: CustomerCreateForm | CustomerEditForm;
  handleChange: (
    key: keyof (CustomerCreateForm | CustomerEditForm),
    value: (CustomerCreateForm | CustomerEditForm)[keyof (CustomerCreateForm | CustomerEditForm)],
  ) => void;
  errors: ValidationErrors;
};

export function BasicInfo({ users, leadSources, form, handleChange, errors }: BasicInfoProps) {
  return (
    <section className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6">
      <h2 className="border-b border-gray-200 pb-2 font-bold">基本情報</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col">
          <label className="mb-1 text-gray-600" htmlFor="name">
            <div className="text-sm font-medium">
              取引先名
              <span className="ml-2 rounded bg-red-500 px-1.5 py-0.5 text-xs font-semibold text-white">
                必須
              </span>
            </div>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                       outline-none placeholder:text-gray-400
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          {errors.name?.[0] && <div className="mt-1 text-sm text-red-500">{errors.name[0]}</div>}
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-gray-600" htmlFor="name_kana">
            <div className="text-sm font-medium">よみがな</div>
          </label>
          <input
            id="name_kana"
            name="name_kana"
            type="text"
            value={form.name_kana ?? ""}
            onChange={(e) => handleChange("name_kana", e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                       outline-none placeholder:text-gray-400
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          {errors.name_kana?.[0] && (
            <div className="mt-1 text-sm text-red-500">{errors.name_kana[0]}</div>
          )}
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-gray-600" htmlFor="short_name">
            <div className="text-sm font-medium">略称</div>
          </label>
          <input
            id="short_name"
            name="short_name"
            type="text"
            value={form.short_name ?? ""}
            onChange={(e) => handleChange("short_name", e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                       outline-none placeholder:text-gray-400
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          {errors.short_name?.[0] && (
            <div className="mt-1 text-sm text-red-500">{errors.short_name[0]}</div>
          )}
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-gray-600" htmlFor="person_in_charge_id">
            <div className="text-sm font-medium">営業担当者</div>
          </label>
          <select
            id="person_in_charge_id"
            name="person_in_charge_id"
            value={form.person_in_charge_id ?? ""}
            onChange={(e) => handleChange("person_in_charge_id", e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-2 py-1.5 text-sm
                       outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          >
            <option value="">選択してください</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>

          {errors.person_in_charge_id?.[0] && (
            <div className="mt-1 text-sm text-red-500">{errors.person_in_charge_id[0]}</div>
          )}
        </div>

        <div className="flex flex-col md:col-span-2">
          <label className="mb-1 text-gray-600" htmlFor="address">
            <div className="text-sm font-medium">住所</div>
          </label>
          <input
            id="address"
            name="address"
            type="text"
            value={form.address ?? ""}
            onChange={(e) => handleChange("address", e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                       outline-none placeholder:text-gray-400
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          {errors.address?.[0] && (
            <div className="mt-1 text-sm text-red-500">{errors.address[0]}</div>
          )}
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-gray-600" htmlFor="tel">
            <div className="text-sm font-medium">電話番号</div>
          </label>
          <input
            id="tel"
            name="tel"
            type="tel"
            value={form.tel ?? ""}
            onChange={(e) => handleChange("tel", e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                       outline-none placeholder:text-gray-400
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          {errors.tel?.[0] && <div className="mt-1 text-sm text-red-500">{errors.tel[0]}</div>}
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-gray-600" htmlFor="fax">
            <div className="text-sm font-medium">FAX番号</div>
          </label>
          <input
            id="fax"
            name="fax"
            type="tel"
            value={form.fax ?? ""}
            onChange={(e) => handleChange("fax", e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                       outline-none placeholder:text-gray-400
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          {errors.fax?.[0] && <div className="mt-1 text-sm text-red-500">{errors.fax[0]}</div>}
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-gray-600" htmlFor="lead_source_id">
            <div className="text-sm font-medium">
              リード獲得元
              <span className="ml-2 rounded bg-red-500 px-1.5 py-0.5 text-xs font-semibold text-white">
                必須
              </span>
            </div>
          </label>
          <select
            id="lead_source_id"
            name="lead_source_id"
            required
            value={form.lead_source_id}
            onChange={(e) => handleChange("lead_source_id", e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-2 py-2 text-sm
                       outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          >
            {leadSources.map((leadSource) => (
              <option key={leadSource.id} value={leadSource.id}>
                {leadSource.name}
              </option>
            ))}
          </select>

          {errors.lead_source_id?.[0] && (
            <div className="mt-1 text-sm text-red-500">{errors.lead_source_id[0]}</div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="mb-1 text-sm font-medium text-gray-600">有効状態</div>

          <label htmlFor="is_active" className="flex h-9 items-center gap-2 text-sm">
            <input
              id="is_active"
              name="is_active"
              type="checkbox"
              defaultChecked
              checked={form.is_active ?? true}
              onChange={(e) => handleChange("is_active", e.target.checked)}
              className="h-4 w-4 accent-blue-600"
            />
            有効
          </label>

          {errors.is_active?.[0] && (
            <div className="mt-1 text-sm text-red-500">{errors.is_active[0]}</div>
          )}
        </div>
      </div>

      <div className="border-t border-gray-200 pt-3">
        <h3 className="mb-2 text-sm font-semibold text-gray-700">支払条件</h3>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
          <div className="flex flex-col">
            <label htmlFor="payment_type" className="mb-1 text-xs text-gray-600">
              支払区分
            </label>
            <select
              id="payment_type"
              name="payment_type"
              value={form.payment_type ?? ""}
              onChange={(e) =>
                handleChange(
                  "payment_type",
                  e.target.value === "" ? null : (e.target.value as TermsType),
                )
              }
              className="w-full rounded-md border border-gray-300 bg-white px-2 py-1.5 text-sm"
            >
              <option value="">未設定</option>

              {Object.values(TermsType).map((type) => (
                <option key={type} value={type}>
                  {termsTypeLabels[type]}
                </option>
              ))}
            </select>
          </div>
          {form.payment_type === "closing" && (
            <>
              <div className="flex flex-col">
                <label htmlFor="payment_closing_day" className="mb-1 text-xs text-gray-600">
                  締日
                </label>
                <select
                  id="payment_closing_day"
                  name="payment_closing_day"
                  value={form.payment_closing_day ?? ""}
                  onChange={(e) => handleChange("payment_closing_day", e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-2 py-1.5 text-sm"
                >
                  <option value="">未設定</option>
                  {Object.values(ClosingDay).map((type) => (
                    <option key={type} value={type}>
                      {closingDayLabels[type]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label htmlFor="payment_month" className="mb-1 text-xs text-gray-600">
                  支払月
                </label>
                <select
                  id="payment_month"
                  name="payment_month"
                  value={form.payment_month ?? ""}
                  onChange={(e) => handleChange("payment_month", e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-2 py-1.5 text-sm"
                >
                  <option value="">未設定</option>
                  {Object.values(PaymentMonth).map((type) => (
                    <option key={type} value={type}>
                      {paymentMonthLabels[type]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label htmlFor="payment_day" className="mb-1 text-xs text-gray-600">
                  支払日
                </label>
                <select
                  id="payment_day"
                  name="payment_day"
                  value={form.payment_day ?? ""}
                  onChange={(e) => handleChange("payment_day", e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-2 py-1.5 text-sm"
                >
                  <option value="">未設定</option>
                  {Object.values(PaymentDay).map((type) => (
                    <option key={type} value={type}>
                      {paymentDayLabels[type]}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}
          {form.payment_type === "each_time" && (
            <div className="flex flex-col">
              <label htmlFor="payment_due_type" className="mb-1 text-xs text-gray-600">
                期限
              </label>
              <select
                id="payment_due_type"
                name="payment_due_type"
                value={form.payment_due_type ?? ""}
                onChange={(e) => handleChange("payment_due_type", e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-2 py-1.5 text-sm"
              >
                <option value="">未設定</option>
                {Object.values(DueType).map((type) => (
                  <option key={type} value={type}>
                    {dueTypeLabels[type]}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {errors.payment_type?.[0] && (
          <div className="mt-1 text-sm text-red-500">{errors.payment_type[0]}</div>
        )}
        {errors.payment_closing_day?.[0] && (
          <div className="mt-1 text-sm text-red-500">{errors.payment_closing_day[0]}</div>
        )}
        {errors.payment_month?.[0] && (
          <div className="mt-1 text-sm text-red-500">{errors.payment_month[0]}</div>
        )}
        {errors.payment_day?.[0] && (
          <div className="mt-1 text-sm text-red-500">{errors.payment_day[0]}</div>
        )}
        {errors.payment_due_type?.[0] && (
          <div className="mt-1 text-sm text-red-500">{errors.payment_due_type[0]}</div>
        )}
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-gray-700">請求条件</h3>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
          <div className="flex flex-col">
            <label htmlFor="billing_type" className="mb-1 text-xs text-gray-600">
              請求区分
            </label>
            <select
              id="billing_type"
              name="billing_type"
              value={form.billing_type ?? ""}
              onChange={(e) =>
                handleChange(
                  "billing_type",
                  e.target.value === "" ? null : (e.target.value as TermsType),
                )
              }
              className="w-full rounded-md border border-gray-300 bg-white px-2 py-1.5 text-sm"
            >
              <option value="">未設定</option>
              {Object.values(TermsType).map((type) => (
                <option key={type} value={type}>
                  {termsTypeLabels[type]}
                </option>
              ))}
            </select>
          </div>
          {form.billing_type === "closing" && (
            <>
              <div className="flex flex-col">
                <label htmlFor="billing_closing_day" className="mb-1 text-xs text-gray-600">
                  締日
                </label>
                <select
                  id="billing_closing_day"
                  name="billing_closing_day"
                  value={form.billing_closing_day ?? ""}
                  onChange={(e) => handleChange("billing_closing_day", e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-2 py-1.5 text-sm"
                >
                  <option value="">未設定</option>
                  {Object.values(ClosingDay).map((type) => (
                    <option key={type} value={type}>
                      {closingDayLabels[type]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label htmlFor="billing_payment_month" className="mb-1 text-xs text-gray-600">
                  請求月
                </label>
                <select
                  id="billing_payment_month"
                  name="billing_payment_month"
                  value={form.billing_payment_month ?? ""}
                  onChange={(e) => handleChange("billing_payment_month", e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-2 py-1.5 text-sm"
                >
                  <option value="">未設定</option>
                  {Object.values(PaymentMonth).map((type) => (
                    <option key={type} value={type}>
                      {paymentMonthLabels[type]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col">
                <label htmlFor="billing_payment_day" className="mb-1 text-xs text-gray-600">
                  請求日
                </label>
                <select
                  id="billing_payment_day"
                  name="billing_payment_day"
                  value={form.billing_payment_day ?? ""}
                  onChange={(e) => handleChange("billing_payment_day", e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-white px-2 py-1.5 text-sm"
                >
                  <option value="">未設定</option>
                  {Object.values(PaymentDay).map((type) => (
                    <option key={type} value={type}>
                      {paymentDayLabels[type]}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}
          {form.billing_type === "each_time" && (
            <div className="flex flex-col">
              <label htmlFor="billing_due_type" className="mb-1 text-xs text-gray-600">
                期限
              </label>
              <select
                id="billing_due_type"
                name="billing_due_type"
                value={form.billing_due_type ?? ""}
                onChange={(e) => handleChange("billing_due_type", e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-2 py-1.5 text-sm"
              >
                <option value="">未設定</option>
                {Object.values(DueType).map((type) => (
                  <option key={type} value={type}>
                    {dueTypeLabels[type]}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
        {errors.billing_type?.[0] && (
          <div className="mt-1 text-sm text-red-500">{errors.billing_type[0]}</div>
        )}
        {errors.billing_closing_day?.[0] && (
          <div className="mt-1 text-sm text-red-500">{errors.billing_closing_day[0]}</div>
        )}
        {errors.billing_payment_month?.[0] && (
          <div className="mt-1 text-sm text-red-500">{errors.billing_payment_month[0]}</div>
        )}
        {errors.billing_payment_day?.[0] && (
          <div className="mt-1 text-sm text-red-500">{errors.billing_payment_day[0]}</div>
        )}
        {errors.billing_due_type?.[0] && (
          <div className="mt-1 text-sm text-red-500">{errors.billing_due_type[0]}</div>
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
          value={form.remarks ?? ""}
          onChange={(e) => handleChange("remarks", e.target.value)}
          className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                     outline-none placeholder:text-gray-400
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>
    </section>
  );
}
