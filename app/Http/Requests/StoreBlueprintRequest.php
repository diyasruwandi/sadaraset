<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class StoreBlueprintRequest extends FormRequest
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
     * @return array<string, array<int, string>>
     */
    public function rules(): array
    {
        return [
            'profile_age' => ['required', 'integer', 'min:17', 'max:65'],
            'burden_category' => ['required', 'integer', 'in:0,1,2'],
            'monthly_budget' => ['required', 'numeric', 'min:10000', 'max:100000000000'],
            'target_future_value' => ['required', 'numeric', 'min:1000000', 'max:1000000000000'],
            'target_horizon_years' => ['required', 'integer', 'min:1', 'max:50'],
            'allocation_cash_pct' => ['required', 'numeric', 'min:0', 'max:100'],
            'allocation_fixed_pct' => ['required', 'numeric', 'min:0', 'max:100'],
            'allocation_equity_pct' => ['required', 'numeric', 'min:0', 'max:100'],
            'behavioral_contract_signed' => ['sometimes', 'boolean'],
        ];
    }

    /**
     * Ensure allocation percentages sum to 100%.
     *
     * @return array<int, callable(Validator): void>
     */
    public function after(): array
    {
        return [
            function (Validator $validator): void {
                $total = (float) $this->input('allocation_cash_pct', 0)
                    + (float) $this->input('allocation_fixed_pct', 0)
                    + (float) $this->input('allocation_equity_pct', 0);

                if (abs($total - 100.0) > 0.1) {
                    $validator->errors()->add(
                        'allocation_equity_pct',
                        'Total pembagian persentase aset (Pasar Uang + SBN + Ekuitas) harus berjumlah 100%.',
                    );
                }
            },
        ];
    }
}
