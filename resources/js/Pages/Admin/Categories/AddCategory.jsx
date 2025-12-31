import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router, usePage } from '@inertiajs/react';
import Footer from '@/Components/Footer';
import Snackbar from '@/Components/Snackbar';
import React, { useState } from 'react';

export default function CategoriesCreate() {
    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        description: '',
    });

    const [snackbar, setSnackbar] = useState({
        show: false,
        message: '',
        type: 'success'
    });

    const submit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('title', data.title);
        formData.append('description', data.description);

        post(route('categories.store'), {
            data: formData,
            forceFormData: true,
            preserveScroll: true,
            preserveState: true, 
            onSuccess: () => {
                reset();
                setSnackbar({
                    show: true,
                    message: 'Category created successfully!',
                    type: 'success'
                });
                setTimeout(() => {
                    router.visit(route('categories.index'));
                }, 1500);
            },
            onError: (errors) => {
                console.log('Errors:', errors);
                setSnackbar({
                    show: true,
                    message: 'Error creating category!',
                    type: 'error'
                });
            },
        });
    };

    const handleSnackbarClose = () => {
        setSnackbar(prev => ({ ...prev, show: false }));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
            <AuthenticatedLayout>
                <Head title="Create Category" />
                
                {/* Snackbar Component */}
                <Snackbar
                    message={snackbar.message}
                    type={snackbar.type}
                    isVisible={snackbar.show}
                    onClose={handleSnackbarClose}
                    duration={3000}
                />

                {/* Breadcrumb */}
                <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-gray-300 text-sm py-4 px-6">
                    <div className="max-w-7xl mx-auto flex items-center space-x-2">
                        <Link href="/" className="hover:text-white transition duration-300">Home</Link>
                        <span>/</span>
                        <Link href={route('categories.index')} className="hover:text-white transition duration-300">Categories</Link>
                        <span>/</span>
                        <span className="text-white font-semibold">Create Category</span>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
                    <div className="flex justify-center">
                        <div className="w-full max-w-2xl">
                            {/* Header */}
                            <div className="text-center mb-12">
                                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                                    Create <span className="text-[#6366F1]">Category</span>
                                </h1>
                                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                    Fill in the details below to add a new product category
                                </p>
                            </div>

                            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                                {/* Form Header */}
                                <div className="px-8 py-6 bg-gradient-to-r from-gray-800 via-gray-900 to-black border-b border-gray-200">
                                    <h2 className="text-2xl font-bold text-white">
                                        Category Details
                                    </h2>
                                    <p className="text-gray-300 text-sm mt-2">Enter the category information</p>
                                </div>

                                {/* Form Body */}
                                <form onSubmit={submit} className="p-8 bg-white">
                                    {/* Title Field */}
                                    <div className="mb-8">
                                        <label htmlFor="title" className="block text-gray-800 text-lg font-semibold mb-3">
                                            Category Title <span className="text-red-600">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            id="title"
                                            name="title"
                                            value={data.title}
                                            onChange={(e) => setData('title', e.target.value)}
                                            className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                            placeholder="e.g. Graphics Cards"
                                            required
                                        />
                                        {errors.title && (
                                            <p className="mt-2 text-sm text-red-600 font-medium">{errors.title}</p>
                                        )}
                                    </div>

                                    {/* Description Field */}
                                    <div className="mb-8">
                                        <label htmlFor="description" className="block text-gray-800 text-lg font-semibold mb-3">
                                            Description <span className="text-red-600">*</span>
                                        </label>
                                        <textarea
                                            id="description"
                                            name="description"
                                            rows="4"
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm resize-vertical"
                                            placeholder="Describe what this category is about..."
                                            required
                                        ></textarea>
                                        {errors.description && (
                                            <p className="mt-2 text-sm text-red-600 font-medium">{errors.description}</p>
                                        )}
                                    </div>

                                    {/* Form Actions */}
                                    <div className="flex items-center justify-between pt-8 border-t border-gray-200">
                                        <Link
                                            href={route('categories.index')}
                                            className="px-8 py-3.5 text-gray-700 hover:text-gray-900 rounded-xl text-base font-semibold transition-all duration-300 hover:bg-gray-100 border border-gray-300 shadow-sm hover:shadow-md"
                                        >
                                            Cancel
                                        </Link>
                                        <button
                                            onClick={() => setSnackbar({ show: true, message: 'Category added successfully!', type: 'success' })}
                                            type="submit"
                                            disabled={processing}
                                            className="px-10 py-3.5 bg-gradient-to-r from-[#6366F1] to-blue-500 hover:from-blue-500 hover:to-[#6366F1] text-white rounded-xl text-base font-bold shadow-lg transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none border border-blue-600 hover:shadow-xl"
                                        >
                                            {processing ? (
                                                <span className="flex items-center">
                                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                    Creating...
                                                </span>
                                            ) : (
                                                <span className="flex items-center">
                                                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                                    </svg>
                                                    Create Category
                                                </span>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>

                            {/* Additional Info */}
                            <div className="mt-8 text-center">
                                <p className="text-gray-600 text-sm">
                                    Need help? Contact our support team for assistance with category creation.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>

            <Footer />
        </div>
    );
}