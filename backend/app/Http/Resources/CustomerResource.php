<?php

namespace App\Http\Resources;

use App\Enums\ClosingDay;
use App\Enums\DueType;
use App\Enums\PaymentDay;
use App\Enums\PaymentMonth;
use App\Enums\TermsType;
use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Customer
 */
class CustomerResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            /**
             * 取引先ID
             *
             * システム内で取引先を一意で識別する番号です。
             *
             * @example 1
             */
            'id' => $this->id,

            /**
             * 取引先名
             *
             * 画面上に表示する取引先名です。
             *
             * @example ABC株式会社
             */
            'name' => $this->name,

            /**
             * 取引先名(よみがな)
             *
             * 画面上に表示する取引先名(よみがな)です。
             * 検索などをする際に使用します。
             *
             * @example えーびーしかぶしきかいしゃ
             */
            'name_kana' => $this->name_kana,

            /**
             * 取引先名(略称)
             *
             * 画面上に表示する取引先名(略称)です。
             * 検索などをする際に使用します。
             *
             * @example えぴし
             */
            'short_name' => $this->short_name,

            /**
             * 住所
             *
             * 画面上に表示する取引先の住所です。
             *
             * @example 大阪府大阪市
             */
            'address' => $this->address,

            /**
             * 電話番号(代表)
             *
             * 画面上に表示する取引先の電話番号(代表)です。
             *
             * @example 06-999-9999
             */
            'tel' => $this->tel,

            /**
             * FAX番号
             *
             * 画面上に表示する取引先のFAX番号です。
             *
             * @example 06-999-9999
             */
            'fax' => $this->fax,

            /**
             * 担当者
             *
             * 画面上に表示する担当者です。
             * 取引先は誰が担当するのかを管理します。
             *
             * @var array{id: int, name: string}|null
             *
             * @example {"id": 1, "name": "山田太郎"}
             */
            'person_in_charge' => $this->whenLoaded('personInCharge', function () {
                return [
                    'id' => $this->personInCharge?->id,
                    'name' => $this->personInCharge?->name,
                ];
            }),

            /**
             * リード獲得元
             *
             * 画面上に表示するリード獲得元です。
             * 取引先になった経路やきっかけを管理します。
             *
             * 値の例：
             * - HP
             * - 営業
             * - 紹介
             *
             * @var array{id: int, name: string}|null
             *
             * @example {"id": 1, "name": "HP"}
             */
            'lead_source' => $this->whenLoaded('leadSource', function () {
                return [
                    'id' => $this->leadSource?->id,
                    'name' => $this->leadSource?->name,
                ];
            }),

            /**
             * 有効状態
             *
             * 取引先の有効状態を表しています。
             *
             * 値の意味：
             * - true(有効)
             * - false(無効)
             *
             * @example true
             */
            'is_active' => $this->is_active,

            /**
             * 備考
             *
             * 取引先に関する補足情報や注意事項を表示します。
             *
             * @example 毎月の月末に受領書を送付する。
             */
            'remarks' => $this->remarks,

            /*
            |--------------------------------------------------------------------------
            | 支払条件
            |--------------------------------------------------------------------------
            */

            /**
             * 支払区分
             *
             * 取引先の支払方法を表示します。
             *
             * 値例：
             * - closing（締め請求）
             * - each_time（都度請求）
             *
             * @var TermsType|null
             *
             * @example closing
             */
            'payment_type' => $this->payment_type,

            /**
             * 支払締日
             *
             * 取引先の支払締日を表示します。
             *
             * 値例：
             * - 10（10日締め）
             * - 15（15日締め）
             * - 20（20日締め）
             * - 25（25日締め）
             * - end_of_month（月末締め）
             *
             * @var ClosingDay|null
             *
             * @example end_of_month
             */
            'payment_closing_day' => $this->payment_closing_day,

            /**
             * 支払月
             *
             * 取引先の支払月を表示します。
             *
             * 入力例：
             * - next_month（翌月）
             * - month_after_next（翌々月）
             *
             * @var PaymentMonth|null
             *
             * @example next_month
             */
            'payment_month' => $this->payment_month,

            /**
             * 支払日
             *
             * 取引先の支払日を表示します。
             *
             * 値例：
             * - 5（5日払い）
             * - 10（10日払い）
             * - 15（15日払い）
             * - 20（20日払い）
             * - 25（25日払い）
             * - end_of_month（月末払い）
             *
             * @var PaymentDay|null
             *
             * @example end_of_month
             */
            'payment_day' => $this->payment_day,

            /**
             * 支払期日
             *
             * 取引先の支払期日を表示します。
             *
             * 値例：
             * - advance（前金）
             * - three_business_days（3営業日）
             * - seven_business_days（7営業日）
             * - immediate（都度／即時）
             *
             * @var DueType|null
             *
             * @example seven_business_days
             */
            'payment_due_type' => $this->payment_due_type,

            /*
            |--------------------------------------------------------------------------
            | 請求条件
            |--------------------------------------------------------------------------
            */

            /**
             * 請求区分
             *
             * 取引先の請求区分を表示します。
             *
             * 入力例：
             * - closing（締め請求）
             * - each_time（都度請求）
             *
             * @var TermsType|null
             *
             * @example closing
             */
            'billing_type' => $this->billing_type,

            /**
             * 請求締日
             *
             * 取引先の請求締日を表示します。
             *
             * 値例：
             * - 10（10日締め）
             * - 15（15日締め）
             * - 20（20日締め）
             * - 25（25日締め）
             * - end_of_month（月末締め）
             *
             * @var ClosingDay|null
             *
             * @example end_of_month
             */
            'billing_closing_day' => $this->billing_closing_day,

            /**
             * 請求に対する支払月
             *
             * 取引先の請求に対する支払月を表示します。
             *
             * 値例：
             * - next_month（翌月）
             * - month_after_next（翌々月）
             *
             * @var PaymentMonth|null
             *
             * @example next_month
             */
            'billing_payment_month' => $this->billing_payment_month,

            /**
             * 請求に対する支払日
             *
             * 取引先の請求に対する支払日を表示します。
             *
             * 値例：
             * - 5（5日払い）
             * - 10（10日払い）
             * - 15（15日払い）
             * - 20（20日払い）
             * - 25（25日払い）
             * - end_of_month（月末払い）
             *
             * @var PaymentDay|null
             *
             * @example end_of_month
             */
            'billing_payment_day' => $this->billing_payment_day,

            /**
             * 請求に対する支払期日
             *
             * 取引先の請求に対する支払期日を表示します。
             * 必要がない場合は省略できます。
             *
             * 値例：
             * - advance（前金）
             * - three_business_days（3営業日）
             * - seven_business_days（7営業日）
             * - immediate（都度／即時）
             *
             * @var DueType|null
             *
             * @example seven_business_days
             */
            'billing_due_type' => $this->billing_due_type,

            'contacts' => CustomerContactResource::collection(
                $this->whenLoaded('contacts')
            ),

            'deliveries' => CustomerDeliveryAddressResource::collection(
                $this->whenLoaded('deliveryAddresses')
            ),
        ];
    }
}
