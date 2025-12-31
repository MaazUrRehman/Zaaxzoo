<?php

namespace App\Http\Controllers;

use App\Models\category; 
use App\Http\Requests\StoreCategoryRequest;
use App\Http\Requests\UpdateCategoryRequest;
use Inertia\Inertia;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Categories/ShowCategory', [
            'categories' => category::all() 
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Categories/AddCategory', [
            'categories' => category::all(),
        ]);
    }

    public function store(StoreCategoryRequest $request)
    {
        try{
            $validated = $request->validated();

        category::create([
            'title' => $validated['title'],
            'description' => $validated['description'],
        ]);
        
        return redirect()->route('categories.index')
            ->with('success', 'Category created successfully.');
        }catch(\Exception $e){
            \Log::error('Error creating category: ' . $e->getMessage());
            return redirect()->back()
                ->with('error', 'An error occurred while creating the category. Please try again.');
        }
        
    }

    public function edit(category $category)
    {
        return Inertia::render('Admin/Categories/UpdateCategory', [
            'category' => $category, 
        ]);
    }

    public function update(UpdateCategoryRequest $request, category $category)
    {
        \Log::info('Update request data:', $request->all());

        $validated = $request->validated();
        $category->update($validated);

        return redirect()->route('categories.index')
            ->with('success', 'Category updated successfully');
    }


    public function destroy(category $category)
    {
        $category->delete();

        return redirect()->route('categories.index')
            ->with('success', 'Category deleted successfully.');
    }

}