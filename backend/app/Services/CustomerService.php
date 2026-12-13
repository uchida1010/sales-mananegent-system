<?php

namespace App\Services;

use App\Models\Customer;
use Illuminate\Support\Facades\DB;

class CustomerService
{
    /**
     * 取引先・連絡先・配送情報を登録します。
     *
     * @param array{
     *     name: string,
     *     name_kana?: string|null,
     *     short_name?: string|null,
     *     address?: string|null,
     *     tel?: string|null,
     *     fax?: string|null,
     *     person_in_charge_id?: int|null,
     *     lead_source_id: int,
     *     payment_type?: string|null,
     *     payment_closing_day?: string|null,
     *     payment_month?: string|null,
     *     payment_day?: string|null,
     *     payment_due_type?: string|null,
     *     billing_type?: string|null,
     *     billing_closing_day?: string|null,
     *     billing_payment_month?: string|null,
     *     billing_payment_day?: string|null,
     *     billing_due_type?: string|null,
     *     is_active?: bool|null,
     *     remarks?: string|null,
     *     contacts?: array<int, array{
     *         name: string,
     *         tel?: string|null,
     *         mobile?: string|null,
     *         email?: string|null,
     *         role?: string|null,
     *         position?: string|null,
     *         is_active?: bool,
     *         remarks?: string|null
     *     }>,
     *     deliveries?: array<int, array{
     *         name: string,
     *         contact_name?: string|null,
     *         address: string,
     *         tel?: string|null,
     *         remarks?: string|null
     *     }>|null
     * } $data
     */
    public function create(array $data)
    {
        $customerData = [
            'name' => $data['name'],
            'name_kana' => $data['name_kana'] ?? null,
            'short_name' => $data['short_name'] ?? null,
            'address' => $data['address'] ?? null,
            'tel' => $data['tel'] ?? null,
            'fax' => $data['fax'] ?? null,
            'person_in_charge_id' => $data['person_in_charge_id'] ?? null,
            'lead_source_id' => $data['lead_source_id'],
            'is_active' => $data['is_active'] ?? true,
            'remarks' => $data['remarks'] ?? null,
            'payment_type' => $data['payment_type'] ?? null,
            'payment_closing_day' => $data['payment_closing_day'] ?? null,
            'payment_month' => $data['payment_month'] ?? null,
            'payment_day' => $data['payment_day'] ?? null,
            'payment_due_type' => $data['payment_due_type'] ?? null,
            'billing_type' => $data['billing_type'] ?? null,
            'billing_closing_day' => $data['billing_closing_day'] ?? null,
            'billing_payment_month' => $data['billing_payment_month'] ?? null,
            'billing_payment_day' => $data['billing_payment_day'] ?? null,
            'billing_due_type' => $data['billing_due_type'] ?? null,
        ];

        $customer = DB::transaction(function () use ($customerData, $data) {
            $customer = Customer::create($customerData);

            $customer->contacts()->createMany($data['contacts'] ?? []);

            $customer->deliveryAddresses()->createMany($data['deliveries'] ?? []);

            return $customer;
        });

        return $customer;
    }

    /**
     * 取引先・連絡先・配送情報を更新します。
     *
     * @param array{
     *     name: string,
     *     name_kana?: string|null,
     *     short_name?: string|null,
     *     address?: string|null,
     *     tel?: string|null,
     *     fax?: string|null,
     *     person_in_charge_id?: int|null,
     *     lead_source_id: int,
     *     payment_type?: string|null,
     *     payment_closing_day?: string|null,
     *     payment_month?: string|null,
     *     payment_day?: string|null,
     *     payment_due_type?: string|null,
     *     billing_type?: string|null,
     *     billing_closing_day?: string|null,
     *     billing_payment_month?: string|null,
     *     billing_payment_day?: string|null,
     *     billing_due_type?: string|null,
     *     is_active?: bool|null,
     *     remarks?: string|null,
     *     contacts?: array<int, array{
     *         id?: int|null,
     *         name: string,
     *         name_kana: string|null,
     *         tel?: string|null,
     *         mobile?: string|null,
     *         email?: string|null,
     *         role?: string|null,
     *         position?: string|null,
     *         is_active?: bool,
     *         remarks?: string|null
     *     }>,
     *     deliveries?: array<int, array{
     *         id?: int|null,
     *         name: string,
     *         contact_name?: string|null,
     *         address: string,
     *         tel?: string|null,
     *         remarks?: string|null
     *     }>|null
     * } $data
     */
    public function update(Customer $customer, array $data)
    {
        $customerData = [
            'name' => $data['name'],
            'name_kana' => $data['name_kana'] ?? null,
            'short_name' => $data['short_name'] ?? null,
            'address' => $data['address'] ?? null,
            'tel' => $data['tel'] ?? null,
            'fax' => $data['fax'] ?? null,
            'person_in_charge_id' => $data['person_in_charge_id'] ?? null,
            'lead_source_id' => $data['lead_source_id'],
            'is_active' => $data['is_active'] ?? true,
            'remarks' => $data['remarks'] ?? null,
            'payment_type' => $data['payment_type'] ?? null,
            'payment_closing_day' => $data['payment_closing_day'] ?? null,
            'payment_month' => $data['payment_month'] ?? null,
            'payment_day' => $data['payment_day'] ?? null,
            'payment_due_type' => $data['payment_due_type'] ?? null,
            'billing_type' => $data['billing_type'] ?? null,
            'billing_closing_day' => $data['billing_closing_day'] ?? null,
            'billing_payment_month' => $data['billing_payment_month'] ?? null,
            'billing_payment_day' => $data['billing_payment_day'] ?? null,
            'billing_due_type' => $data['billing_due_type'] ?? null,
        ];

        DB::transaction(function () use ($customer, $customerData, $data) {
            $customer->update($customerData);

            $contactIds = [];

            foreach ($data['contacts'] ?? [] as $contact) {
                $savedContact = $customer->contacts()->updateOrCreate(
                    ['id' => $contact['id'] ?? null],
                    $contact
                );

                $contactIds[] = $savedContact->id;
            }

            $customer->contacts()
                ->whereNotIn('id', $contactIds)
                ->delete();

            $deliveryIds = [];

            foreach ($data['deliveries'] ?? [] as $delivery) {
                $savedDelivery = $customer->deliveryAddresses()->updateOrCreate(
                    ['id' => $delivery['id'] ?? null],
                    $delivery
                );

                $deliveryIds[] = $savedDelivery->id;
            }

            $customer->deliveryAddresses()
                ->whereNotIn('id', $deliveryIds)
                ->delete();
        });

        return $customer;
    }
}
