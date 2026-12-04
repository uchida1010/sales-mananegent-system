import { type UserResource, type CustomerStoreRequest } from "~/api/salesManagementSystem";
import type { ValidationErrors } from "../useCustomerCreate.ts";

type BasicInfoProps = {
  users: UserResource[];
  storeForm: CustomerStoreRequest;
  handleContactChange: (
    index: number,
    key: keyof NonNullable<CustomerStoreRequest["contacts"]>[number],
    value: string | number | boolean | null,
  ) => void;
  handleAddContact: () => void;
  handleRemoveContact: (index: number) => void;
  errors: ValidationErrors;
};

export function ContactInfo({
  users,
  storeForm,
  handleContactChange,
  handleAddContact,
  handleRemoveContact,
  errors,
}: BasicInfoProps) {
  return (
    <section className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6">
      <div className="flex items-center justify-between border-b border-gray-200 pb-2">
        <h2 className="font-bold">連絡先情報</h2>

        <button
          type="button"
          onClick={handleAddContact}
          className="rounded-md border border-blue-500 px-3 py-1.5 text-sm font-medium text-blue-600
                 transition hover:bg-blue-50"
        >
          ＋ 連絡先を追加
        </button>
      </div>

      {errors.contacts?.[0] && (
        <div className="mt-1 text-sm text-red-500">{errors.contacts[0]}</div>
      )}

      {storeForm.contacts?.map((contact, index) => (
        <div className="flex flex-col gap-4 rounded-md border border-gray-200 bg-gray-50 p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-700">連絡先 {`${index + 1}`}</h3>

            <button
              type="button"
              onClick={() => handleRemoveContact(index)}
              className="rounded-md px-3 py-1 text-sm text-red-600 transition hover:bg-red-50"
            >
              削除
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col">
              <label htmlFor={`contact-name-${index}`} className="mb-1 text-gray-600">
                <div className="text-sm font-medium">
                  名前
                  <span className="ml-2 rounded bg-red-500 px-1.5 py-0.5 text-xs font-semibold text-white">
                    必須
                  </span>
                </div>
              </label>

              <input
                id={`contact-name-${index}`}
                name={`contacts[${index}][name]`}
                type="text"
                maxLength={255}
                value={contact.name ?? ""}
                onChange={(e) => handleContactChange(index, "name", e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                     outline-none placeholder:text-gray-400
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors[`contacts.${index}.name`]?.[0] && (
                <div className="mt-1 text-sm text-red-500">
                  {errors[`contacts.${index}.name`]?.[0]}
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor={`contact-position-${index}`} className="mb-1 text-gray-600">
                <div className="text-sm font-medium">役職</div>
              </label>

              <input
                id={`contact-position-${index}`}
                name={`contacts[${index}][position]`}
                type="text"
                maxLength={255}
                placeholder="例：部長、課長"
                value={contact.position ?? ""}
                onChange={(e) => handleContactChange(index, "position", e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                     outline-none placeholder:text-gray-400
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors[`contacts.${index}.position`]?.[0] && (
                <div className="mt-1 text-sm text-red-500">
                  {errors[`contacts.${index}.position`]?.[0]}
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor={`contact-role-${index}`} className="mb-1 text-gray-600">
                <div className="text-sm font-medium">役割</div>
              </label>

              <input
                id={`contact-role-${index}`}
                name="contacts[${index}][role]"
                type="text"
                maxLength={255}
                placeholder="例：購買担当、経理担当"
                value={contact.role ?? ""}
                onChange={(e) => handleContactChange(index, "role", e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                     outline-none placeholder:text-gray-400
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors[`contacts.${index}.role`]?.[0] && (
                <div className="mt-1 text-sm text-red-500">
                  {errors[`contacts.${index}.role`]?.[0]}
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor={`contact-person-in-charge-id-${index}`}
                className="mb-1 text-gray-600"
              >
                <div className="text-sm font-medium">営業担当者</div>
              </label>

              <select
                id={`contact-person-in-charge-id-${index}`}
                name="contacts[${index}][person_in_charge_id]"
                value={contact.person_in_charge_id ?? ""}
                onChange={(e) => handleContactChange(index, "person_in_charge_id", e.target.value)}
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

              {errors[`contacts.${index}.person_in_charge_id`]?.[0] && (
                <div className="mt-1 text-sm text-red-500">
                  {errors[`contacts.${index}.person_in_charge_id`]?.[0]}
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor={`contact-tel-${index}`} className="mb-1 text-gray-600">
                <div className="text-sm font-medium">電話番号</div>
              </label>

              <input
                id={`contact-tel-${index}`}
                name="contacts[${index}][tel]"
                type="tel"
                maxLength={50}
                value={contact.tel ?? ""}
                onChange={(e) => handleContactChange(index, "tel", e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                     outline-none placeholder:text-gray-400
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors[`contacts.${index}.tel`]?.[0] && (
                <div className="mt-1 text-sm text-red-500">
                  {errors[`contacts.${index}.tel`]?.[0]}
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor={`contact-mobile-${index}`} className="mb-1 text-gray-600">
                <div className="text-sm font-medium">携帯番号</div>
              </label>

              <input
                id={`contact-mobile-${index}`}
                name="contacts[${index}][mobile]"
                type="tel"
                maxLength={50}
                value={contact.mobile ?? ""}
                onChange={(e) => handleContactChange(index, "mobile", e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                     outline-none placeholder:text-gray-400
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors[`contacts.${index}.mobile`]?.[0] && (
                <div className="mt-1 text-sm text-red-500">
                  {errors[`contacts.${index}.mobile`]?.[0]}
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <label htmlFor={`contact-email-${index}`} className="mb-1 text-gray-600">
                <div className="text-sm font-medium">メールアドレス</div>
              </label>

              <input
                id={`contact-email-${index}`}
                name="contacts[${index}][email]"
                type="email"
                maxLength={255}
                value={contact.email ?? ""}
                onChange={(e) => handleContactChange(index, "email", e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                     outline-none placeholder:text-gray-400
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors[`contacts.${index}.email`]?.[0] && (
                <div className="mt-1 text-sm text-red-500">
                  {errors[`contacts.${index}.email`]?.[0]}
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <div className="mb-1 text-sm font-medium text-gray-600">有効状態</div>

              <label
                htmlFor={`contact-is-active-${index}`}
                className="flex h-9 items-center gap-2 text-sm"
              >
                <input
                  id={`contact-is-active-${index}`}
                  name="contacts[${index}][is_active]"
                  type="checkbox"
                  defaultChecked
                  checked={contact.is_active ?? true}
                  onChange={(e) => handleContactChange(index, "is_active", e.target.checked)}
                  className="h-4 w-4 accent-blue-600"
                />
                有効
              </label>

              {errors[`contacts.${index}.is_active`]?.[0] && (
                <div className="mt-1 text-sm text-red-500">
                  {errors[`contacts.${index}.is_active`]?.[0]}
                </div>
              )}
            </div>

            <div className="flex flex-col md:col-span-2">
              <label htmlFor={`contact-remarks-${index}`} className="mb-1 text-gray-600">
                <div className="text-sm font-medium">備考</div>
              </label>

              <textarea
                id={`contact-remarks-${index}`}
                name="contacts[${index}][remarks]"
                rows={2}
                value={contact.remarks ?? ""}
                onChange={(e) => handleContactChange(index, "remarks", e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-2 py-1 text-sm
                     outline-none placeholder:text-gray-400
                     focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors[`contacts.${index}.remarks`]?.[0] && (
                <div className="mt-1 text-sm text-red-500">
                  {errors[`contacts.${index}.remarks`]?.[0]}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
