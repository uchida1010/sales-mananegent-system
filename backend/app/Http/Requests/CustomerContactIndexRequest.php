<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class CustomerContactIndexRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [

            /**
             * 担当者名または担当者のよみがなで検索します。
             *
             * 部分一致検索を行います。
             * 入力した文字列が担当者名または担当者名のよみがなに一部含まれる担当者を取得します。
             *
             * 検索例：
             * - "田中" → 「田中 太郎」、「田中 次郎」
             * - "たなか" → 「たなか たろう」、「たなか じろう」
             *
             * @example　田中 太郎、たなか たろう
             */
            'keyword' => ['sometimes', 'string'],

            /**
             * 連絡先IDで検索します。
             *
             * 完全一致検索を行います。
             * 入力した数字と一致する連絡先IDを持つ担当者を取得します。
             *
             * 検索例：
             * - 1
             * - 123
             *
             * @example 123
             */
            'id' => ['sometimes', 'Integer'],

            /**
             * 所属取引先で検索します。
             *
             * 部分一致検索を行います。
             * 入力した文字列が所属取引先を持つ担当者を取得します。
             *
             * 検索例：
             * - "田中" → 「田中金属株式会社」「株式会社田中商事」
             * - "たなか" → 「たなかきんぞくかぶしきかいしゃ」
             *
             * @example 田中金属,たなかきんぞく
             */
            'customerName' => ['sometimes', 'string'],

            /**
             * メールアドレスで検索します。
             *
             * 部分一致検索を行います。
             * 入力した文字列が一部に含まれるメールアドレスを持つ担当者を取得します。
             *
             * 検索例：
             * - tanaka@example.com
             * - yamada@example.com
             *
             * @example tanaka@example.com
             */
            'email' => ['sometimes', 'string'],

            /**
             * TEL(代表)または携帯番号で検索します。
             *
             * 部分一致検索を行います。
             * 入力した文字列が一部に含まれるTEL(代表)または携帯番号を持つ担当者を取得します。
             *
             * 検索例：
             * - 123-456-7890
             * - 1234567890
             *
             * @example　1234567890
             */
            'telMobile' => ['sometimes', 'string'],

            /**
             * 有効状態の担当者を指定します。
             *
             * 1を指定した場合は有効状態の担当者のみ取得します。
             * 0または未指定の場合は、有効状態に関係なく取得します。
             *
             * API仕様上は文字列として受け取ります。
             *
             * 指定例：
             * - 1
             * - 0
             *
             * @example 1
             */
            'activeOnly' => ['sometimes', 'string'],

            /**
             * ページ番号を指定します。
             *
             * ページネーションされた一覧データの取得対象ページを指定します。
             * 指定しない場合は1ページ目を取得します。
             *
             * 1ページあたりの取得件数はサーバー側で設定された件数に従います。
             *
             * 指定例：
             * - 1 : 1ページ目を取得
             * - 2 : 2ページ目を取得
             * - 3 : 3ページ目を取得
             *
             * リクエスト例：
             * - /api/customer?page=1
             * - /api/customer?page=2
             *
             * @example 1
             */
            'page' => ['sometimes', 'string'],
        ];
    }
}
