<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateproductsRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'product_name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'moq' => 'required|integer|min:1',
            'place_of_origin' => 'required|string|max:255',
            'brand_name' => 'required|string|max:255',
            'certification' => 'nullable|string|max:255',
            'model_number' => 'required|string|max:255',
            'description' => 'nullable|string|max:1024',
            'packaging_details' => 'nullable|string',
            'delivery_time' => 'required|string|max:255',
            'payment_terms' => 'required|string|max:255',
            'supply_ability' => 'required|string|max:255',
            'pn' => 'required|string|max:255',
            'images' => 'nullable|array',
            'images.*' => 'sometimes|image|mimes:jpeg,png,jpg,gif|max:2048',
            'existing_images' => 'nullable|string',
        ];
    }

    public function messages()
    {
        return [
            'images.*.image' => 'Each file must be an image.',
            'images.*.mimes' => 'Images must be jpeg, png, jpg, or gif format.',
            'images.*.max' => 'Each image must not be larger than 2MB.',
        ];
    }
}