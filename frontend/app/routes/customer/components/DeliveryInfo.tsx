import { type CustomerStoreRequest } from "~/api/salesManagementSystem";
import type { ValidationErrors, CustomerCreateForm } from "../useCustomerCreate.ts";
import type { CustomerEditForm } from "../useCustomerEdit";

type BasicInfoProps = {
  form: CustomerCreateForm | CustomerEditForm;
  handleDeliveryChange: (
    index: number,
    key: keyof NonNullable<CustomerStoreRequest["deliveries"]>[number],
    value: string | null,
  ) => void;
  handleAddDelivery: () => void;
  handleRemoveDelivery: (index: number) => void;
  errors: ValidationErrors;
};

export function DeliveryInfo({
  form,
  handleDeliveryChange,
  handleAddDelivery,
  handleRemoveDelivery,
  errors,
}: BasicInfoProps) {
  return (
    <section className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6">
      <div className="flex items-center justify-between border-b border-gray-200 pb-2">
        <h2 className="font-bold">配送情報</h2>

        <button
          type="button"
          onClick={handleAddDelivery}
          className="rounded-md border border-blue-500 px-3 py-1.5 text-sm font-medium text-blue-600
                 transition hover:bg-blue-50"
        >
          ＋ 配送先を追加
        </button>
      </div>
      {form.deliveries?.map((delivery, index) => (
        <div
          key={delivery.clientId}
          className="flex flex-col gap-4 rounded-md border border-gray-200 bg-gray-50 p-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-700">配送情報 {`${index + 1}`}</h3>

            <button
              type="button"
              onClick={() => handleRemoveDelivery(index)}
              className="rounded-md px-3 py-1 text-sm text-red-600 transition hover:bg-red-50"
            >
              削除
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col">
              <label htmlFor={`delivery-name-${index}`} className="mb-1 text-gray-600">
                <div className="text-sm font-medium">
                  出荷元・納品先名
                  <span className="ml-2 rounded bg-red-500 px-1.5 py-0.5 text-xs font-semibold text-white">
                    必須
                  </span>
                </div>
              </label>

              <input
                id={`delivery-name-${index}`}
                name={`delivery-[${index}][name]`}
                type="text"
                maxLength={255}
                value={delivery.name ?? ""}
                onChange={(e) => handleDeliveryChange(index, "name", e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                     outline-none placeholder:text-gray-400
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors[`deliveries.${index}.name`]?.[0] && (
                <div className="mt-1 text-sm text-red-500">
                  {errors[`deliveries.${index}.name`]?.[0]}
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor={`delivery-contact-name-${index}`} className="mb-1 text-gray-600">
                <div className="text-sm font-medium">納品先担当者名</div>
              </label>

              <input
                id={`delivery-contact-name-${index}`}
                name={`delivery-[${index}][contact-name]`}
                type="text"
                maxLength={255}
                value={delivery?.contact_name ?? ""}
                onChange={(e) => handleDeliveryChange(index, "contact_name", e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                     outline-none placeholder:text-gray-400
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors[`deliveries.${index}.contact_name`]?.[0] && (
                <div className="mt-1 text-sm text-red-500">
                  {errors[`deliveries.${index}.contact_name`]?.[0]}
                </div>
              )}
            </div>

            <div className="flex flex-col md:col-span-2">
              <label htmlFor={`delivery-address-${index}`} className="mb-1 text-gray-600">
                <div className="text-sm font-medium">
                  住所
                  <span className="ml-2 rounded bg-red-500 px-1.5 py-0.5 text-xs font-semibold text-white">
                    必須
                  </span>
                </div>
              </label>

              <input
                id={`delivery-address-${index}`}
                name={`delivery-[${index}][delivery-address]`}
                type="text"
                maxLength={255}
                value={delivery?.address ?? ""}
                onChange={(e) => handleDeliveryChange(index, "address", e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                     outline-none placeholder:text-gray-400
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors[`deliveries.${index}.address`]?.[0] && (
                <div className="mt-1 text-sm text-red-500">
                  {errors[`deliveries.${index}.address`]?.[0]}
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor={`delivery-tel-${index}`} className="mb-1 text-gray-600">
                <div className="text-sm font-medium">電話番号</div>
              </label>

              <input
                id={`delivery-tel-${index}`}
                name={`delivery-[${index}][tel]`}
                type="tel"
                maxLength={50}
                value={delivery?.tel ?? ""}
                onChange={(e) => handleDeliveryChange(index, "tel", e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                     outline-none placeholder:text-gray-400
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors[`deliveries.${index}.tel`]?.[0] && (
                <div className="mt-1 text-sm text-red-500">
                  {errors[`deliveries.${index}.tel`]?.[0]}
                </div>
              )}
            </div>

            <div className="flex flex-col md:col-span-2">
              <label htmlFor={`delivery-remarks-${index}`} className="mb-1 text-gray-600">
                <div className="text-sm font-medium">備考</div>
              </label>

              <textarea
                id={`delivery-remarks-${index}`}
                name={`delivery-[${index}][remarks]`}
                rows={2}
                value={delivery?.remarks ?? ""}
                onChange={(e) => handleDeliveryChange(index, "remarks", e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                     outline-none placeholder:text-gray-400
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors[`deliveries.${index}.remarks`]?.[0] && (
                <div className="mt-1 text-sm text-red-500">
                  {errors[`deliveries.${index}.remarks`]?.[0]}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
