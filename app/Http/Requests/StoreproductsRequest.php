<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreproductsRequest extends FormRequest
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
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'product_name' => 'required|string|max:255',
            'price' => 'required|numeric',
            'moq' => 'required|integer',
            'images' => 'nullable',
            'images.*' => 'image|mimes:jpg,jpeg,png,webp|max:2048',
            'place_of_origin' => 'nullable|string|max:255',
            'brand_name' => 'nullable|string|max:255',
            'certification' => 'nullable|string|max:255',
            'model_number' => 'nullable|string|max:255',
            'description' => 'nullable|string|max:1024',
            'packaging_details' => 'nullable|string|max:1024',
            'delivery_time' => 'nullable|string|max:255',        
            'payment_terms' => 'nullable|string|max:255',
            'supply_ability' => 'nullable|string|max:255',
            'pn' => 'nullable|string|max:255',
        ];
    }
}
