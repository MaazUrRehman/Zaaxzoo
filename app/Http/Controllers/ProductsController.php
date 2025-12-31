<?php

namespace App\Http\Controllers;

use App\Models\products;
use App\Http\Requests\StoreproductsRequest;
use App\Http\Requests\UpdateproductsRequest;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\category;

class ProductsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Admin/Products/ShowProducts', [
            'products' => products::all() 
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */

    public function create()
    {
        return Inertia::render('Admin/Products/ProductsCreate', [
            'categories' => Category::all(),
        ]);
    }
    

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreproductsRequest $request)
    {
        try{
            $validated = $request->validated();

        $imagePaths = [];
        if ($request->hasFile('images')) {
            $counter=1;
            foreach ($request->file('images') as $image) {
                $filename =  $counter . '.' . $validated['product_name'] . '.' . $validated['brand_name'] . '.' . $image->extension();
                // $image->move(public_path('assets/products'), $filename);
                $image->move($_SERVER['DOCUMENT_ROOT'] . '/assets/products', $filename);
                $imagePaths[] = $filename;
                $counter++;
            }
        }
        

        products::create([
            'product_name' => $validated['product_name'],
            'price' => $validated['price'],
            'moq' => $validated['moq'],
            'images' => $imagePaths,
            'place_of_origin' => $validated['place_of_origin'],
            'brand_name' => $validated['brand_name'],
            'certification' => $validated['certification'],
            'model_number' => $validated['model_number'],
            'description' => $validated['description'],
            'packaging_details' => $validated['packaging_details'],
            'delivery_time' => $validated['delivery_time'],
            'payment_terms' => $validated['payment_terms'],
            'supply_ability' => $validated['supply_ability'],
            'pn' => $validated['pn'],
        ]);

        return redirect()->route('products.index')
            ->with('success', 'Product created successfully.');
        }catch(\Exception $e){
            \Log::error('Error creating product', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            dd($e->getMessage());

            return redirect()->back()
                ->with('error', 'An error occurred while creating the product. Please try again.');
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(products $products)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(products $product)
    {
        $categories = Category::all(); // or whatever your categories are
        $product->images = is_string($product->images)
        ? json_decode($product->images, true)
        : ($product->images ?? []);

        return inertia('Admin/Products/UpdateProducts', [
            'product' => $product,
            'categories' => $categories,
        ]);
    }

    

    public function update(UpdateproductsRequest $request, products $product)
    {
        try {
            $validated = $request->validated();

            // ✅ Validate new uploaded images
            $request->validate([
                'new_images.*' => 'image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            ]);

            $currentImages = is_string($product->images)
            ? json_decode($product->images, true)
            : ($product->images ?? []);

            // ✅ Get kept images from frontend (decode only if string)
            $keptImages = is_string($request->existing_images)
                ? json_decode($request->existing_images, true)
                : ($request->existing_images ?? []);

            // ✅ Determine which images were removed by comparing arrays
            $removedImages = array_diff($currentImages, $keptImages);

                    // ✅ Delete removed images from folder
                    foreach ($removedImages as $removed) {
                        $path = public_path('assets/products/' . $removed);
                        if (file_exists($path)) {
                            unlink($path);
                        }
                    }

            // ✅ Upload new images (if any)
            $newImages = [];
            if ($request->hasFile('new_images')) {
                $counter = 1;
                foreach ($request->file('new_images') as $newimg) {
                    $filename = $validated['product_name'] . '.' . $counter . '.' . time() . '.' . $newimg->extension();
                    $newimg->move(public_path('assets/products/'), $filename);
                    $newImages[] = $filename;
                    $counter++;
                }
            }

            // ✅ Merge kept + new images
            $allImages = array_merge($keptImages, $newImages);
            

            // ✅ Update product record
            $product->update([
                'product_name' => $validated['product_name'],
                'price' => $validated['price'],
                'moq' => $validated['moq'],
                'place_of_origin' => $validated['place_of_origin'],
                'brand_name' => $validated['brand_name'],
                'certification' => $validated['certification'],
                'model_number' => $validated['model_number'],
                'description' => $validated['description'],
                'packaging_details' => $validated['packaging_details'],
                'delivery_time' => $validated['delivery_time'],
                'payment_terms' => $validated['payment_terms'],
                'supply_ability' => $validated['supply_ability'],
                'pn' => $validated['pn'],
                'images' => $allImages,
            ]);

            return redirect()->route('products.index')
                ->with('success', 'Product updated successfully.');

        } catch (\Exception $e) {
            \Log::error('Error updating product', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'product_id' => $product->id ?? null,
            ]);

            return redirect()->back()->with('error', 'Error updating product.');
        }
    }


/**
     * Remove the specified resource from storage.
     */
    public function destroy(products $product)
    {
        $images = is_string($product->images)
        ? json_decode($product->images, true)
        : $product->images;

        if (is_array($images)) {
            foreach ($images as $image) {
                $imagePath = public_path('assets/products/' . $image);
                if (file_exists($imagePath)) {
                    unlink($imagePath);
                }
            }
        }

        $product->delete();

        return redirect()->route('products.index')
            ->with('success', 'Products deleted successfully.');
    }   
}
