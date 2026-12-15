<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class CustomerContactUpdateRequest extends FormRequest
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
        $customerId = $this->route('customer')->id;

        return [

            /**
             * 連絡先の所属取引先IDを指定します。
             *
             * 更新する担当者が所属する取引先のIDを指定してください。
             * 所属取引先IDの指定は必須です。
             * 登録済みの取引先のIDのみ指定できます。
             *
             * @example 1
             */
            'customer_id' => ['required', 'integer', 'exists:customers,id'],

            /**
             * 担当者の氏名を指定します。
             *
             * 更新する担当者の氏名を指定してください。
             * すべての担当者で氏名の入力が必須です。
             * 最大255文字まで入力できます。
             *
             * 入力例：
             * - 田中太郎
             * - 山田花子
             *
             * @example 田中太郎
             */
            'name' => ['required', 'string', 'max:255'],

            /**
             * 担当者のよみがなを指定します。
             *
             * 更新する担当者のよみがなを指定してください。
             * 最大255文字まで入力できます。
             * 必要がない場合は省略できます。
             *
             * 入力例：
             * - たなかたろう
             * - やまだはなこ
             *
             * @example たなかたろう
             */
            'name_kana' => ['nullable', 'string', 'max:255'],

            /**
             * 担当者の電話番号(代表)を指定します。
             *
             * 更新する担当者の電話番号(代表)を指定してください。
             * ハイフンを含む電話番号も入力できます。
             * 最大20文字まで入力できます。
             * 必要がない場合は省略できます。
             *
             * 入力例：
             * - 123-456-7890
             * - 1234567890
             *
             * @example 123-456-7890
             */
            'tel' => ['nullable', 'string', 'max:20'],

            /**
             * 担当者の携帯番号を指定します。
             *
             * 更新する担当者の携帯番号を指定してください。
             * ハイフンを含む携帯番号も入力できます。
             * 最大20文字まで入力できます。
             * 必要がない場合は省略できます。
             *
             * 入力例：
             * - 090-1234-5678
             * - 080-1234-5678
             *
             * @example 090-1234-5678
             */
            'mobile' => ['nullable', 'string', 'max:20'],

            /**
             * 担当者のメールアドレスを指定します。
             *
             * 更新する担当者のメールアドレスを指定してください。
             * 有効なメールアドレス形式で入力してください。
             * 最大255文字まで入力できます。
             * 必要がない場合は省略できます。
             *
             * 入力例：
             * - tanaka@example.com
             * - yamada@example.com
             *
             * @example tanaka@example.com
             */
            'email' => ['nullable', 'email', 'max:255'],

            /**
             * 担当者の役割を指定します。
             *
             * 更新する担当者の役割を指定してください。
             * 最大255文字まで入力できます。
             * 必要がない場合は省略できます。
             *
             * 入力例：
             * - メイン担当者
             * - 経理担当者
             *
             * @example メイン担当者
             */
            'role' => ['nullable', 'string', 'max:255'],

            /**
             * 担当者の役職を指定します。
             *
             * 更新する担当者の役職を指定してください。
             * 最大255文字まで入力できます。
             * 必要がない場合は省略できます。
             *
             * 入力例：
             * - 営業部長
             * - 代表取締役
             *
             * @example 営業部長
             */
            'position' => ['nullable', 'string', 'max:255'],

            /**
             * 担当者の有効状態を指定します。
             *
             * 更新する担当者の有効状態を指定してください。
             * trueの場合は有効、falseの場合は無効として扱います。
             * 必要がない場合は省略でき、省略時はtrue（有効）として登録します。
             *
             * 入力例：
             * - true（有効）
             * - false（無効）
             *
             * @example true
             */
            'is_active' => ['sometimes', 'boolean'],

            /**
             * 担当者の備考を指定します。
             *
             * 更新する担当者の補足情報や注意事項を指定してください。
             * 最大1000文字まで入力できます。
             * 必要がない場合は省略できます。
             *
             * 入力例：
             * - 連絡は基本的にメールで対応する
             *
             * @example 緊急時は携帯電話に連絡する。
             */
            'remarks' => ['nullable', 'string', 'max:1000'],

        ];
    }

    public function messages(): array
    {
        return [
            'required' => ':attributeは必須です。',
            'string' => ':attributeは文字列で入力してください。',
            'integer' => ':attributeは数値で入力してください。',
            'boolean' => ':attributeの入力内容が不正です。',
            'max.string' => ':attributeは:max文字以内で入力してください。',
            'email' => ':attributeはメールアドレス形式で入力してください。',
            'exists' => '選択した:attributeが存在しません。',
        ];
    }

    public function attributes(): array
    {
        return [
            'customer_id' => '所属取引先',
            'name' => '氏名',
            'name_kana' => 'よみがな',
            'tel' => '電話番号',
            'mobile' => '携帯番号',
            'email' => 'メールアドレス',
            'role' => '役割',
            'position' => '役職',
            'is_active' => '有効状態',
            'remarks' => '備考',
        ];
    }
}
