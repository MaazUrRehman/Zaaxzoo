<?php

namespace App\Http\Controllers;
use App\Models\products;
use App\Models\category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log; 
use Inertia\Inertia;

class PagesController extends Controller
{
    public function homeView()
    {
        return Inertia::render('Home',[
            'products' => products::all(),
            'categories' => category::all(),
        ]);
    }

    public function aboutView()
    {
        return Inertia::render('AboutUs',[
            'products' => products::all(),
            'categories' => category::all(),
        ]);
    }

    public function contactView()
    {
        return Inertia::render('ContactUs');
    }

    public function factoryTourView()
    {
        return Inertia::render('FactoryTour');
    }

    public function qualityControlView()
    {
        return Inertia::render('QualityControl');
    }

    public function requestQuoteView()
    {
        return Inertia::render('RequestQuote');
    }

    public function productsView(Request $request)
    {

        $products = products::query();
        $categories = category::all();
        
        // Check if search query exists
        if ($request->has('search') && !empty($request->search)) {
            $searchTerm = $request->search;
            $products->where(function($query) use ($searchTerm) {
                $query->where('product_name', 'like', '%' . $searchTerm . '%')
                    ->orWhere('brand_name', 'like', '%' . $searchTerm . '%');
            });
        }
        
        $products = $products->get();
        
        return Inertia::render('Products', [
            'products' => $products,
            'categories' => $categories,
            'searchQuery' => $request->search ?? '', // Pass search query to frontend
        ]);
    }

    // public function productDetailsView(products $product){
        
    //     return Inertia::render('ProductDetails', [
    //         'product' => $product,
    //         'allproducts' => products::all(),
    //         'categories' => category::all(),
    //     ]);
    // }



    public function productDetailsView($manufacturer, $pn, $description)
    {
        // Log the incoming parameters for debugging
        Log::info('Product Details Request:', [
            'manufacturer' => $manufacturer,
            'pn' => $pn,
            'description' => $description
        ]);
        
        // Decode URL parameters
        $brandName = str_replace('-', ' ', $manufacturer);
        $productName = str_replace('-', ' ', $description);
        
        Log::info('Decoded Parameters:', [
            'brand_name' => $brandName,
            'pn' => $pn,
            'product_name' => $productName
        ]);
        
        // First try to find by pn only (most reliable)
        $product = products::where('pn', $pn)->first();
        
        if ($product) {
            Log::info('Product found by PN:', ['id' => $product->id, 'name' => $product->product_name]);
            
            // If found by PN, but brand_name doesn't match, still return the product
            // But we can log a warning
            if ($product->brand_name !== $brandName) {
                Log::warning('Brand name mismatch:', [
                    'expected' => $brandName,
                    'actual' => $product->brand_name
                ]);
            }
            
            return Inertia::render('ProductDetails', [
                'product' => $product,
                'allproducts' => products::all(),
                'categories' => category::all(),
            ]);
        }
        
        // If not found by PN, try with all parameters
        $product = products::where('pn', $pn)
            ->where('brand_name', $brandName)
            ->where('product_name', $productName)
            ->first();
        
        if ($product) {
            return Inertia::render('ProductDetails', [
                'product' => $product,
                'allproducts' => products::all(),
                'categories' => category::all(),
            ]);
        }
        
        // Last resort: try with brand_name and product_name only
        $product = products::where('brand_name', $brandName)
            ->where('product_name', $productName)
            ->first();
        
        if (!$product) {
            abort(404, 'Product not found with parameters: ' . json_encode([
                'brand_name' => $brandName,
                'pn' => $pn,
                'product_name' => $productName
            ]));
        }
        
        return Inertia::render('ProductDetails', [
            'product' => $product,
            'allproducts' => products::all(),
            'categories' => category::all(),
        ]);
    }





    public function productDetailsById(products $product)
    {
        return Inertia::render('ProductDetails', [
            'product' => $product,
            'allproducts' => products::all(),
            'categories' => category::all(),
        ]);
    }

    public function requestQuoteForProduct(products $product){
        return Inertia::render('RequestQuoteForProduct',[
            'product' => $product
        ]);
    }

    public function policiesView()
    {
        return Inertia::render('Policies');
    }

    public function sortedProducts(category $category) {
        $allproducts = products::all();
        
        $categoryProducts = products::where('brand_name', $category->title)->get();
        $categories = category::all();
        
        return Inertia::render('SortedProducts', [
            'category' => $category,
            'products' => $categoryProducts,
            'categories' => $categories,
            'allproducts' => $allproducts, 
        ]);
    }

}
