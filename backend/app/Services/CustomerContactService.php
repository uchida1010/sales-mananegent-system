<?php

namespace App\Services;

use App\Models\CustomerContact;
use Illuminate\Support\Facades\DB;

class CustomerContactService
{
    /**
     * 連絡先を登録します。
     *
     * @param array{
     *     customer_id: int,
     *     name: string,
     *     name_kana: string|null,
     *     tel?: string|null,
     *     mobile?: string|null,
     *     email?: string|null,
     *     role?: string|null,
     *     position?: string|null,
     *     is_active?: bool,
     *     remarks?: string|null
     * } $data
     */
    public function create(array $data)
    {
        $customerContactData = [
            'customer_id' => $data['customer_id'],
            'name' => $data['name'],
            'name_kana' => $data['name_kana'] ?? null,
            'tel' => $data['tel'] ?? null,
            'mobile' => $data['mobile'] ?? null,
            'email' => $data['email'] ?? null,
            'role' => $data['role'] ?? null,
            'position' => $data['position'] ?? null,
            'is_active' => $data['is_active'] ?? true,
            'remarks' => $data['remarks'] ?? null,
        ];

        $customerContact = DB::transaction(function () use ($customerContactData) {
            $customerContact = CustomerContact::create($customerContactData);

            return $customerContact;
        });

        return $customerContact;
    }
}
