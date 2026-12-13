<?php

namespace App\Http\Resources;

use App\Models\CustomerContact;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin CustomerContact
 */
class CustomerContactResource extends JsonResource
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
             * 取引先担当者ID
             *
             * システム内で取引先担当者を一意で識別する番号です。
             *
             * @example 1
             */
            'id' => $this->id,

            /**
             * 取引先の担当者名
             *
             * 画面上に表示する取引先の担当者です。
             *
             * @example 田中太郎
             */
            'name' => $this->name,

            /**
             * 取引先の担当者名(よみがな)
             *
             * 画面上に表示する取引先の担当者(よみがな)です。
             *
             * @example たなかたろう
             */
            'name_kana' => $this->name_kana,

            /**
             * 取引先担当者の電話番号(代表)
             *
             * 画面上に表示する取引先担当者の電話番号(代表)です。
             *
             * @example 06-999-9999
             */
            'tel' => $this->tel,

            /**
             * 取引先担当者の携帯番号
             *
             * 画面上に表示する取引先担当者の携帯番号です。
             *
             * @example 090-1234-5678
             */
            'mobile' => $this->mobile,

            /**
             * 取引先担当者のメールアドレス
             *
             * 画面上に表示する取引先担当者のメールアドレスです。
             *
             * @example tanaka@example.com
             */
            'email' => $this->email,

            /**
             * 取引先担当者の役割
             *
             * 画面上に表示する取引先担当者の役割です。
             *
             * @example メイン担当者
             */
            'role' => $this->role,

            /**
             * 取引先担当者の役職
             *
             * 画面上に表示する取引先担当者の役職です。
             *
             * @example 営業部長
             */
            'position' => $this->position,

            /**
             * 取引先担当者の有効状態
             *
             * 取引先担当者の有効状態です。
             *
             * 値例：
             * - true(有効)
             * - false(無効)
             *
             * @example true
             */
            'is_active' => $this->is_active,

            /**
             * 備考
             *
             * 取引先担当者に関する補足情報や注意事項です。
             *
             * @example 関東エリアを担当している。
             */
            'remarks' => $this->remarks,

            /**
             * 所属取引先
             *
             * 取引先担当者が所属する取引先情報です。
             * 所属取引先のIDと取引先名を取得します。
             *
             * - id：所属取引先を一意で識別する番号です。
             * - name：画面上に表示する所属取引先名です。
             *
             * @example {"id": 1, "name": "株式会社田中商事"}
             */
            'customer' => $this->whenLoaded('customer', fn () => [
                'id' => $this->customer->id,
                'name' => $this->customer->name,
            ]),

        ];
    }
}
