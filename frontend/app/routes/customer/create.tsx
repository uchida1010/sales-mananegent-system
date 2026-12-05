import "../../app.css";
import { DoubleNavbar } from "../../components/DoubleNavbar";
import { userIndex, leadSourcesIndex } from "~/api/salesManagementSystem";
import Axios from "axios";
import { redirect } from "react-router";
import { BasicInfo } from "./components/BasicInfo";
import { ContactInfo } from "./components/ContactInfo";
import { DeliveryInfo } from "./components/DeliveryInfo";
import { useCustomerCreate } from "./useCustomerCreate";

export function meta() {
  return [{ title: "取引先登録ページ" }, { name: "description", content: "Cusotmer Create Page" }];
}

export async function clientLoader() {
  try {
    const [usersResponse, leadSourcesResource] = await Promise.all([
      userIndex(),
      leadSourcesIndex(),
    ]);

    return {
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

export default function CustomerCreate({
  loaderData,
}: {
  loaderData: Awaited<ReturnType<typeof clientLoader>>;
}) {
  const { users, leadSources } = loaderData;

  const {
    storeForm,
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
  } = useCustomerCreate();

  return (
    <>
      <div className="flex md:flex-row bg-gray-100">
        <DoubleNavbar />

        <main className="flex-1 p-6">
          <h1 className="font-bold">取引先登録</h1>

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
                storeForm={storeForm}
                handleChange={handleChange}
                errors={errors}
              />

              <ContactInfo
                users={users}
                storeForm={storeForm}
                handleContactChange={handleContactChange}
                handleAddContact={handleAddContact}
                handleRemoveContact={handleRemoveContact}
                errors={errors}
              />

              <DeliveryInfo
                storeForm={storeForm}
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
                {isSubmitting ? "登録中..." : "登録"}
              </button>
            </form>
          </div>
        </main>
      </div>
    </>
  );
}
