<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('product_name');
            $table->decimal('price', 10, 2); 
            $table->integer('moq'); 
            $table->json('images')->nullable(); 
            $table->string('place_of_origin');
            $table->string('brand_name');
            $table->string('certification')->nullable(); 
            $table->string('model_number');
            $table->integer('minimum_order_quantity'); 
            $table->text('packaging_details')->nullable(); 
            $table->string('delivery_time');
            $table->string('payment_terms');
            $table->string('supply_ability'); 
            $table->string('pn'); 
            $table->boolean('status')->default(true); 
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
