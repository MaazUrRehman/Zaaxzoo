import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, Link, useForm, router } from '@inertiajs/react';
import Footer from '@/Components/Footer';
import ConfirmationModal from '@/Components/ConfirmationModal';
import Snackbar from '@/Components/Snackbar';

export default function CategoriesShow() {
    const { categories } = usePage().props;
    const [showModal, setShowModal] = useState(false);
    const [categoryToDelete, setCategoryToDelete] = useState(null);
    const { delete: destroy, processing } = useForm();

    const [snackbar, setSnackbar] = useState({
        show: false,
        message: '',
        type: 'success'
    });

    const handleSnackbarClose = () => {
        setSnackbar(prev => ({ ...prev, show: false }));
    }

    const handleDeleteOptimized = () => {
        if (!categoryToDelete) return;
        
        console.log('Optimized delete called');
        
        // Immediately close modal and show loading
        setShowModal(false);
        
        destroy(route('categories.destroy', categoryToDelete.id), {
            preserveScroll: false,
            onSuccess: () => {
                setSnackbar({
                    show: true,
                    message: 'Category deleted successfully!',
                    type: 'success'
                });
            },
            onError: (errors) => {
                setSnackbar({
                    show: true,
                    message: 'Error deleting category!',
                    type: 'error'
                });
            },
        });
        
        setCategoryToDelete(null);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
            <AuthenticatedLayout>
                <Head title="Categories List" />

                {/* Breadcrumb */}
                <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-gray-300 text-sm py-4 px-6">
                    <div className="max-w-7xl mx-auto flex items-center space-x-2">
                        <Link href="/" className="hover:text-white transition duration-300">Home</Link>
                        <span>/</span>
                        <span className="text-white font-semibold">Categories</span>
                    </div>
                </div>

                {/* Snackbar Component */}
                <Snackbar
                    message={snackbar.message}
                    type={snackbar.type}
                    isVisible={snackbar.show}
                    onClose={handleSnackbarClose}
                    duration={3000}
                />

                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                            Product <span className="text-[#6366F1]">Categories</span>
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Manage your product categories and organize your inventory efficiently
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-8">
                        <table className="w-full table-auto text-sm text-center text-gray-800">
                            <thead>
                                <tr className="bg-gradient-to-r from-gray-800 via-gray-900 to-black">
                                    <th className="px-6 py-5 text-white font-bold text-lg">Title</th>
                                    <th className="px-6 py-5 text-white font-bold text-lg">Description</th>
                                    <th className="px-6 py-5 text-white font-bold text-lg">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {categories.map((category) => (
                                    <tr
                                        key={category.id}
                                        className="border-b border-gray-100 hover:bg-gray-50 transition-all duration-300 group"
                                    >
                                        <td className="px-6 py-5 font-semibold text-gray-900 text-base group-hover:text-[#6366F1] transition-colors duration-300">
                                            {category.title}
                                        </td>
                                        <td className="px-6 py-5 max-w-md">
                                            {category.description ? (
                                                <span className="text-gray-700 text-base leading-relaxed">{category.description}</span>
                                            ) : (
                                                <span className="text-gray-400 italic text-base">No description provided</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-5 space-x-3">
                                            <Link
                                                href={route('categories.edit', category.id)}
                                                className="px-6 py-2.5 text-gray-700 hover:text-gray-900 rounded-xl text-sm font-semibold transition-all duration-300 hover:bg-gray-100 border border-gray-300 shadow-sm hover:shadow-md"
                                            >
                                                Edit
                                            </Link>
                                            <button
                                                onClick={() => {
                                                    setCategoryToDelete(category);
                                                    setShowModal(true);
                                                }}
                                                disabled={processing}
                                                className="px-6 py-2.5 text-red-600 hover:text-white hover:bg-red-600 rounded-xl text-sm font-semibold transition-all duration-300 hover:shadow-md border border-red-300 hover:border-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                {processing && categoryToDelete?.id === category.id ? (
                                                    <span className="flex items-center">
                                                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                        </svg>
                                                        Deleting...
                                                    </span>
                                                ) : (
                                                    'Delete'
                                                )}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Add New Category Button */}
                    <div className="flex justify-end">
                        <Link
                            href={route('categories.create')}
                            className="px-8 py-3.5 bg-gradient-to-r from-[#6366F1] to-blue-500 hover:from-blue-500 hover:to-[#6366F1] text-white rounded-xl text-base font-bold shadow-lg transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl border border-blue-600"
                        >
                            <span className="flex items-center">
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                Add New Category
                            </span>
                        </Link>
                    </div>

                    {/* Empty State */}
                    {categories.length === 0 && (
                        <div className="text-center py-12">
                            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 max-w-md mx-auto">
                                <div className="text-6xl mb-4">📁</div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">No Categories Found</h3>
                                <p className="text-gray-600 mb-6">Get started by creating your first product category</p>
                                <Link
                                    href={route('categories.create')}
                                    className="px-8 py-3 bg-gradient-to-r from-[#6366F1] to-blue-500 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
                                >
                                    Create First Category
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </AuthenticatedLayout>
            
            <ConfirmationModal
                show={showModal}
                title="Confirm Deletion"
                message="Are you sure you want to delete this category? This action cannot be undone."
                onConfirm={handleDeleteOptimized}
                onCancel={() => {
                    setShowModal(false);
                    setCategoryToDelete(null);
                }}
                processing={processing}
            />
            
            <Footer />
        </div>
    );
}