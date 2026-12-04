<?php

namespace App\Models;

use Database\Factories\CustomerFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Customer extends Model
{
    /** @use HasFactory<CustomerFactory> */
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'name_kana',
        'short_name',
        'address',
        'tel',
        'fax',
        'payment_type',
        'payment_closing_day',
        'payment_month',
        'payment_day',
        'payment_due_type',
        'fax',
        'billing_type',
        'billing_closing_day',
        'billing_payment_month',
        'billing_payment_day',
        'billing_due_type',
        'person_in_charge_id',
        'lead_source_id',
        'is_active',
        'remarks',
    ];

    /**
     * @return BelongsTo<User, $this>
     */
    public function personInCharge(): BelongsTo
    {
        return $this->belongsTo(User::class, 'person_in_charge_id');
    }

    /**
     * @return BelongsTo<LeadSource, $this>
     */
    public function leadSource(): BelongsTo
    {
        return $this->belongsTo(LeadSource::class, 'lead_source_id');
    }

    /**
     * @return HasMany<CustomerContact, $this>
     */
    public function contacts(): HasMany
    {
        return $this->hasMany(CustomerContact::class, 'customer_id');
    }

    /**
     * @return HasMany<CustomerDeliveryAddress, $this>
     */
    public function deliveryAddresses(): HasMany
    {
        return $this->hasMany(CustomerDeliveryAddress::class, 'customer_id');
    }
}
