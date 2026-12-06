<?php

namespace App\Http\Resources;

use App\Models\CustomerDeliveryAddress;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin CustomerDeliveryAddress
 */
class CustomerDeliveryAddressResource extends JsonResource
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
             * 配送情報ID
             *
             * システム内で配送情報を一意で識別する番号です。
             *
             * @example 1
             */
            'id' => $this->id,

            /**
             * 出荷元名または納品先名
             *
             * 画面上に表示する出荷元名または納品先名です。
             *
             * @example 田中太郎
             */
            'name' => $this->name,

            /**
             * 出荷元または納品先の担当者名
             *
             * 画面上に表示する出荷元または納品先の担当者名です。
             *
             * @example 06-999-9999
             */
            'contact_name' => $this->contact_name,

            /**
             * 出荷元または納品先の住所
             *
             * 画面上に表示する出荷元または納品先の住所です。
             *
             * @example 090-1234-5678
             */
            'address' => $this->address,

            /**
             * 出荷元または納品先の電話番号
             *
             * 画面上に表示する出荷元または納品先の電話番号です。
             *
             * @example tanaka@example.com
             */
            'tel' => $this->tel,

            /**
             * 備考
             *
             * 出荷元または納品先に関する補足情報や注意事項です。
             *
             * @example 入庫可能時間：13時から15時
             */
            'remarks' => $this->remarks,

        ];
    }
}
