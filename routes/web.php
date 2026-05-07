<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PagesController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProductsController;
use App\Http\Controllers\RequestQuoteController;
use App\Http\Controllers\RequestQuote;
use App\Http\Controllers\Controller;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware(['auth'])->group(function () {
    Route::get('/categories', [CategoryController::class, 'index'])->name('categories.index');
    Route::get('/categories/create', [CategoryController::class, 'create'])->name('categories.create');
    Route::post('/categories', [CategoryController::class, 'store'])->name('categories.store');
    Route::get('/categories/{category}', [CategoryController::class, 'show'])->name('categories.show');
    Route::get('/categories/{category}/edit', [CategoryController::class, 'edit'])->name('categories.edit');
    Route::put('/categories/{category}', [CategoryController::class, 'update'])->name('categories.update');
    Route::delete('/categories/{category}', [CategoryController::class, 'destroy'])->name('categories.destroy');
});

Route::middleware(['auth'])->group(function () {
    Route::get('/products', [ProductsController::class, 'index'])->name('products.index');
    Route::get('/products/create', [ProductsController::class, 'create'])->name('products.create');
    Route::post('/products', [ProductsController::class, 'store'])->name('products.store');
    Route::get('/products/{product}/edit', [ProductsController::class, 'edit'])->name('products.edit');
    Route::put('/products/{product}', [ProductsController::class, 'update'])->name('products.update');
    Route::delete('/products/{product}', [ProductsController::class, 'destroy'])->name('products.destroy');
});

Route::get('/', [PagesController::class, 'homeView'])->name('home');
Route::get('/about', [PagesController::class, 'aboutView'])->name('about');
Route::get('/contact', [PagesController::class, 'contactView'])->name('contact');
Route::get('/factory-tour', [PagesController::class, 'factoryTourView'])->name('factorytour');
Route::get('/quality-control', [PagesController::class, 'qualityControlView'])->name('qualitycontrol');
Route::get('/request-quote', [PagesController::class, 'requestQuoteView'])->name('requestquote');
Route::get('/products-page', [PagesController::class, 'productsView'])->name('products-page');

Route::get('/products/{product}', [PagesController::class, 'productDetailsById'])
    ->name('productDetailsById')
    ->whereNumber('product');

Route::get('/products/category/{category}', [PagesController::class, 'sortedProducts'])->name('sortedProducts');

Route::get('/{manufacturer}/{pn}/{description}', [PagesController::class, 'productDetailsView'])
    ->name('productDetailsView')
    ->where('manufacturer', '.*')
    ->where('pn', '.*')
    ->where('description', '.*');

Route::get('/return-to-back', [PagesController::class, 'returnToBack'])->name('returnToBack');
Route::get('/request-quote-for-product/{product}', [PagesController::class, 'requestQuoteForProduct'])->name('requestQuoteForProduct');
Route::get('/policies', [PagesController::class, 'policiesView'])->name('policies');


Route::post('/send-product-request-quote', [RequestQuoteController::class, 'sendProductRequestQuote'])->name('sendProductRequestQuote');
Route::post('/send-direct-request-quote', [RequestQuoteController::class, 'sendDirectRequestQuote'])->name('sendDirectRequestQuote');



require __DIR__.'/auth.php';
