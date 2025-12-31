<?php

namespace App\Http\Controllers;
use App\Models\products;
use App\Models\category;
use Illuminate\Http\Request;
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

    public function productDetailsView(products $product){
        
        return Inertia::render('ProductDetails', [
            'product' => $product,
            'allproducts' => products::all(),
            'categories' => category::all(),
        ]);
    }

//     public function productDetailsView(products $product) {
//     // Get categories with product count where brand_name matches category title
//     $categories = category::select('categories.*')
//         ->selectSub(function($query) {
//             $query->from('products')
//                   ->selectRaw('COUNT(*)')
//                   ->whereColumn('products.brand_name', 'categories.title');
//         }, 'products_count')
//         ->get();
    
//     // Get recommended products with same brand_name as current product
//     $recommendedProducts = products::where('brand_name', $product->brand_name)
//         ->where('id', '!=', $product->id)
//         ->limit(8)
//         ->get();
    
//     return Inertia::render('ProductDetails', [
//         'product' => $product,
//         'allproducts' => $recommendedProducts,
//         'categories' => $categories,
//     ]);
// }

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
