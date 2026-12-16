<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreDisciplineLogRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        return [
            'log_date' => ['required', 'date', 'before_or_equal:today'],
            'nominal_invested' => ['required', 'numeric', 'min:10000', 'max:100000000000'],
            'target_asset_class' => ['required', 'string', Rule::in(['RDPU', 'SBN', 'GOLD', 'INDEX_STOCK'])],
            'disciplined_status' => ['required', 'boolean'],
            'emotional_state' => ['required', 'string', Rule::in(['Tenang', 'Cemas', 'Serakah', 'FOMO'])],
        ];
    }

    /**
     * Get custom validation messages in Indonesian.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'log_date.before_or_equal' => 'Tanggal pencatatan tidak boleh melebihi hari ini.',
            'nominal_invested.min' => 'Nominal setoran minimal Rp10.000.',
        ];
    }
}
