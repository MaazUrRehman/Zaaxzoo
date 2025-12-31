import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import Footer from '@/Components/Footer';
import SnackBar from '@/Components/SnackBar'; 
import React, { useEffect, useState } from 'react';

export default function CategoriesEdit({ category }) {
    const { data, setData, put, processing, errors } = useForm({
        title: category?.title || '',
        description: category?.description || '',
    });
    
    const [snackbar, setSnackbar] = useState({
        show: false,
        message: '',
        type: 'success'
    });

    useEffect(() => {
        if (category) {
            setData({
                title: category.title,  
                description: category.description,
            });
        }
    }, [category]);

    const submit = (e) => {
        e.preventDefault();
        
        console.log('Submitting form...');

        put(route('categories.update', category.id), {
            onSuccess: () => {
                console.log('SUCCESS: Category updated');
            },
            onError: (errors) => {
                console.log('ERROR:', errors);
                setSnackbar({
                    show: true,
                    message: 'Error updating category! Please check the form.',
                    type: 'error'
                });
            },
            preserveScroll: true
        });
    };
    const handleSnackbarClose = () => {
        console.log('Closing snackbar');
        setSnackbar(prev => ({ ...prev, show: false }));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
            <AuthenticatedLayout>
                <Head title="Edit Category" />
                {/* SnackBar Component - Kept exactly the same */}
                <SnackBar
                    message={snackbar.message}
                    type={snackbar.type}
                    isVisible={snackbar.show}
                    onClose={handleSnackbarClose}
                    duration={1000}
                />

                {/* Breadcrumb */}
                <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-gray-300 text-sm py-3 px-6">
                    <div className="max-w-7xl mx-auto flex items-center space-x-2">
                        <Link href="/" className="hover:text-white transition">Home</Link>
                        <span>/</span>
                        <Link href={route('categories.index')} className="hover:text-white transition">Categories</Link>
                        <span>/</span>
                        <span className="text-white font-semibold">Edit Category</span>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-12">
                    <div className="flex justify-center">
                        <div className="w-full max-w-2xl">
                            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                                <div className="px-8 py-6 bg-gradient-to-r from-gray-800 via-gray-900 to-black border-b border-gray-200">
                                    <h2 className="text-3xl font-bold text-white">
                                        Edit Category
                                    </h2>
                                    <p className="text-gray-300 text-sm mt-2">Update the details for "{category?.title}"</p>
                                </div>

                                <form onSubmit={submit} className="p-8 bg-white">
                                    <div className="mb-6">
                                        <label htmlFor="title" className="block text-gray-800 text-sm font-medium mb-2">
                                            Category Title <span className="text-red-600">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            id="title"
                                            name="title"
                                            value={data.title}
                                            onChange={(e) => setData('title', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-200"
                                            placeholder="e.g. Nvidia"
                                            required
                                        />
                                        {errors.title && (
                                            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                                        )}
                                    </div>

                                    <div className="mb-6">
                                        <label htmlFor="description" className="block text-gray-800 text-sm font-medium mb-2">
                                            Description <span className="text-red-600">*</span>
                                        </label>
                                        <textarea
                                            id="description"
                                            name="description"
                                            rows="4"
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-200"
                                            placeholder="Describe what this category is about..."
                                            required
                                        ></textarea>
                                        {errors.description && (
                                            <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                                        )}
                                    </div>

                                    <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                                        <Link
                                            href={route('categories.index')}
                                            className="px-6 py-2.5 text-gray-600 hover:text-gray-900 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-gray-100 border border-gray-300"
                                        >
                                            Cancel
                                        </Link>
                                        <button
                                            onClick={() => setSnackbar({ show: true, message: 'Category updated successfully!', type: 'success' })}
                                            type="submit"
                                            disabled={processing}
                                            className="px-8 py-2.5 bg-gradient-to-r from-[#6366F1] to-blue-500 hover:from-blue-500 hover:to-[#6366F1] text-white rounded-xl text-sm font-bold shadow-lg transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none border border-blue-600"
                                        >
                                            {processing ? 'Updating...' : 'Update Category'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>

            <Footer />
        </div>
    );
}