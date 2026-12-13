<?php

namespace Database\Factories;

use App\Models\Customer;
use Illuminate\Database\Eloquent\Factories\Factory;

class CustomerDeliveryAddressFactory extends Factory
{
    public function definition(): array
    {
        return [
            'customer_id' => Customer::factory(),
            'name' => fake()->randomElement([
                '本社',
                '大阪営業所',
                '東京営業所',
                '第一工場',
                '第二工場',
                '物流倉庫',
            ]),
            'contact_name' => fake('ja_JP')->name(),
            'address' => fake('ja_JP')->address(),
            'tel' => fake('ja_JP')->phoneNumber(),
            'remarks' => null,
        ];
    }
}
