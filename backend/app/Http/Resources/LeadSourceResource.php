<?php

namespace App\Http\Resources;

use App\Models\LeadSource;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin LeadSource
 */
class LeadSourceResource extends JsonResource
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
             * リード獲得元ID
             *
             * システム内でリード獲得元を一意で識別する番号です。
             *
             * @example 1
             */
            'id' => $this->id,

            /**
             * リード獲得元名
             *
             * 画面上に表示するリード獲得元名です。
             *
             * @example お問い合わせ
             */
            'name' => $this->name,

            /**
             * 表示順
             *
             * 選択肢における表示順序を指定する数値です。
             * 数値が小さいほど優先して表示されます。
             *
             * @example 1
             */
            'sortOrder' => $this->sort_order,

            /**
             * 有効状態
             *
             * 選択肢として利用可能かどうかを示します。
             * trueの場合は有効、falseの場合は無効となります。
             * 無効の場合は選択肢に表示されません。
             *
             * @example true
             */
            'isActive' => $this->is_active,
        ];
    }
}
