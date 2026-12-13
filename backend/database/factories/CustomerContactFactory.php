<?php

namespace Database\Factories;

use App\Models\Customer;
use Illuminate\Database\Eloquent\Factories\Factory;

class CustomerContactFactory extends Factory
{
    public function definition(): array
    {
        return [
            'customer_id' => Customer::factory(),
            'name' => fake('ja_JP')->name(),
            'tel' => fake('ja_JP')->phoneNumber(),
            'mobile' => fake()->numerify('090-####-####'),
            'email' => fake()->safeEmail(),
            'role' => fake()->randomElement([
                '営業部',
                '購買部',
                '総務部',
                '経理部',
            ]),
            'position' => fake()->randomElement([
                '部長',
                '課長',
                '主任',
                '一般社員',
            ]),
            'is_active' => true,
            'remarks' => null,
        ];
    }
}
