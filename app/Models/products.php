<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class products extends Model
{
    use HasFactory;

    protected $fillable = [
        'product_name',
        'price',
        'moq',
        'images',
        'place_of_origin',
        'brand_name',
        'certification',
        'model_number',
        'description',
        'packaging_details',
        'delivery_time',
        'payment_terms',
        'supply_ability',
        'pn',
    ];

    protected $casts = [
        'images' => 'array',
    ];
}
