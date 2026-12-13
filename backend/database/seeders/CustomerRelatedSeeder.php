<?php

namespace Database\Seeders;

use App\Models\Customer;
use App\Models\CustomerContact;
use App\Models\CustomerDeliveryAddress;
use Illuminate\Database\Seeder;

class CustomerRelatedSeeder extends Seeder
{
    public function run(): void
    {
        Customer::all()->each(function (Customer $customer) {
            CustomerContact::factory()
                ->count(rand(0, 3))
                ->create([
                    'customer_id' => $customer->id,
                ]);

            CustomerDeliveryAddress::factory()
                ->count(rand(0, 3))
                ->create([
                    'customer_id' => $customer->id,
                ]);
        });
    }
}
