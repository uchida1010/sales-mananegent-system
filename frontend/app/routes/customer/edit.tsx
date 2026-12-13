import "../../app.css";
import { DoubleNavbar } from "../../components/DoubleNavbar";
import { userIndex, leadSourcesIndex, customerShow } from "~/api/salesManagementSystem";
import { BasicInfo } from "./components/BasicInfo";
import { ContactInfo } from "./components/ContactInfo";
import { DeliveryInfo } from "./components/DeliveryInfo";
import { useCustomerEdit } from "./useCustomerEdit";
import type { Route } from "./+types/edit";

export function meta() {
  return [{ title: "取引先編集ページ" }, { name: "description", content: "Cusotmer Edit Page" }];
}

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const [usersResponse, leadSourcesResponse, customerResponse] = await Promise.all([
    userIndex(),
    leadSourcesIndex(),
    customerShow(Number(params.id)),
  ]);

  return {
    customer: customerResponse.data,
    users: usersResponse.data,
    leadSources: leadSourcesResponse.data,
  };
}

export default function CustomerEdit({
  loaderData,
}: {
  loaderData: Awaited<ReturnType<typeof clientLoader>>;
}) {
  const { users, leadSources, customer } = loaderData;

  const {
    updateForm,
    handleChange,
    error,
    errors,
    handleSubmit,
    handleContactChange,
    handleDeliveryChange,
    handleAddContact,
    handleRemoveContact,
    handleAddDelivery,
    handleRemoveDelivery,
    isSubmitting,
    handleDelete,
  } = useCustomerEdit(customer);

  return (
    <>
      <div className="flex md:flex-row bg-gray-100">
        <DoubleNavbar />

        <main className="flex-1 p-6">
          <div className="flex items-center justify-between">
            <h1 className="font-bold">取引先編集</h1>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleDelete}
              className="rounded-md px-3 py-1 text-sm text-red-600 transition hover:bg-red-50"
            >
              {isSubmitting ? "削除中..." : "削除"}
            </button>
          </div>
          <div className="mt-2 flex gap-4">
            <form
              className="mt-2 flex w-full max-w-4xl flex-col gap-4"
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

              <BasicInfo
                users={users}
                leadSources={leadSources}
                form={updateForm}
                handleChange={handleChange}
                errors={errors}
              />

              <ContactInfo
                form={updateForm}
                handleContactChange={handleContactChange}
                handleAddContact={handleAddContact}
                handleRemoveContact={handleRemoveContact}
                errors={errors}
              />

              <DeliveryInfo
                form={updateForm}
                handleDeliveryChange={handleDeliveryChange}
                handleAddDelivery={handleAddDelivery}
                handleRemoveDelivery={handleRemoveDelivery}
                errors={errors}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-fit rounded-md bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white
                         shadow-sm transition
                         hover:bg-blue-700 hover:shadow-md
                         active:bg-blue-800 active:shadow-sm"
              >
                {isSubmitting ? "更新中..." : "更新"}
              </button>
            </form>
          </div>
        </main>
      </div>
    </>
  );
}
