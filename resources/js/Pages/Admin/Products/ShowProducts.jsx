import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, Link, useForm, router } from '@inertiajs/react';
import Footer from '@/Components/Footer';
import ConfirmationModal from '@/Components/ConfirmationModal';
import Snackbar from '@/Components/Snackbar';

export default function ProductsShow() {
    const { products } = usePage().props;
    const [showModal, setShowModal] = useState(false);
    const [productToDelete, setProductToDelete] = useState(null);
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
        if (!productToDelete) return;

        console.log('Optimized delete called');

        // Immediately close modal and show loading
        setShowModal(false);

        destroy(route('products.destroy', productToDelete.id), {
            preserveScroll: false,
            onSuccess: () => {
                setSnackbar({
                    show: true,
                    message: 'Product deleted successfully!',
                    type: 'success'
                });
            },
            onError: (errors) => {
                setSnackbar({
                    show: true,
                    message: 'Error deleting product!',
                    type: 'error'
                });
            },
        });

        setProductToDelete(null);
    };

    // Format currency
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    // Truncate long text
    const truncateText = (text, maxLength = 50) => {
        if (!text) return 'N/A';
        return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
            <AuthenticatedLayout>
                <Head title="Products List" />

                {/* Breadcrumb */}
                <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-gray-300 text-sm py-4 px-6">
                    <div className="max-w-7xl mx-auto flex items-center space-x-2">
                        <Link href="/" className="hover:text-white transition duration-300">Home</Link>
                        <span>/</span>
                        <span className="text-white font-semibold">Products</span>
                    </div>
                </div>

                {/* Snackbar Component - Kept exactly the same */}
                <Snackbar
                    message={snackbar.message}
                    type={snackbar.type}
                    isVisible={snackbar.show}
                    onClose={handleSnackbarClose}
                    duration={1000}
                />

                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                            Our <span className="text-[#6366F1]">Products</span>
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Manage your product inventory and organize your offerings efficiently
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-8">
                        <div className="overflow-x-auto">
                            <table className="w-full table-auto text-sm text-center text-gray-800">
                                <thead>
                                    <tr className="bg-gradient-to-r from-gray-800 via-gray-900 to-black">
                                        <th className="px-4 py-5 text-white font-bold text-lg">Product</th>
                                        <th className="px-4 py-5 text-white font-bold text-lg">Price</th>
                                        <th className="px-4 py-5 text-white font-bold text-lg">MOQ</th>
                                        <th className="px-4 py-5 text-white font-bold text-lg">Brand</th>
                                        <th className="px-4 py-5 text-white font-bold text-lg">Origin</th>
                                        <th className="px-4 py-5 text-white font-bold text-lg">Model No.</th>
                                        <th className="px-4 py-5 text-white font-bold text-lg">Supply Ability</th>
                                        <th className="px-4 py-5 text-white font-bold text-sm">Packaging Details</th>
                                        <th className="px-4 py-5 text-white font-bold text-lg">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map((product) => (
                                        <tr
                                            key={product.id}
                                            className="border-b border-gray-100 hover:bg-gray-50 transition-all duration-300 group"
                                        >
                                            {/* Product Name & Image */}
                                            <td className="px-4 py-5">
                                                <div className="flex items-center space-x-3">
                                                    {(() => {
                                                        let images = [];
                                                        try {
                                                            images = typeof product.images === 'string' ? JSON.parse(product.images) : product.images;
                                                        } catch (e) {
                                                            images = [];
                                                        }

                                                        return images && images.length > 0 ? (
                                                            <img
                                                                src={`/assets/products/${images[0]}`}
                                                                alt={product.product_name}
                                                                className="w-12 h-12 object-cover rounded-xl border border-gray-200"
                                                            />
                                                        ) : (
                                                            <div className="w-12 h-12 bg-gray-100 rounded-xl border border-gray-200 flex items-center justify-center">
                                                                <span className="text-gray-400 text-xs">No Image</span>
                                                            </div>
                                                        );
                                                    })()}

                                                    <div className="text-left">
                                                        <div className="font-semibold text-gray-900 group-hover:text-[#6366F1] transition-colors duration-300">
                                                            {truncateText(product.product_name, 30)}
                                                        </div>
                                                        <div className="text-xs text-gray-500">
                                                            PN: {product.pn}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Price */}
                                            <td className="px-4 py-5">
                                                <span className="font-bold text-[#6366F1] text-lg">
                                                    {formatCurrency(product.price)}
                                                </span>
                                            </td>

                                            {/* MOQ */}
                                            <td className="px-4 py-5">
                                                <span className="font-medium text-gray-700 bg-gray-100 px-3 py-1.5 rounded-xl">
                                                    {product.moq}
                                                </span>
                                            </td>

                                            {/* Brand Name */}
                                            <td className="px-4 py-5">
                                                <span className="font-medium text-gray-700 bg-gray-100 px-3 py-1.5 rounded-xl">
                                                    {product.brand_name}
                                                </span>
                                            </td>

                                            {/* Place of Origin */}
                                            <td className="px-4 py-5">
                                                <span className="text-gray-700">
                                                    {product.place_of_origin}
                                                </span>
                                            </td>

                                            {/* Model Number */}
                                            <td className="px-4 py-5">
                                                <span className="font-mono text-sm text-gray-700 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-200">
                                                    {product.model_number}
                                                </span>
                                            </td>

                                            {/* Supply Ability */}
                                            <td className="px-4 py-5">
                                                <span className="text-gray-700">
                                                    {truncateText(product.supply_ability, 20)}
                                                </span>
                                            </td>

                                            {/* packaging details */}
                                            <td className="px-4 py-5">
                                                <span className="font-mono text-sm text-gray-700 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-200">
                                                    {truncateText(product.packaging_details, 20)}
                                                </span>
                                            </td>

                                            {/* Actions */}
                                            <td className="px-4 py-5 space-x-2">
                                                <Link
                                                    href={route('products.edit', product.id)}
                                                    className="inline-flex items-center px-4 py-2 text-gray-700 hover:text-gray-900 rounded-xl text-sm font-semibold transition-all duration-300 hover:bg-gray-100 border border-gray-300 shadow-sm hover:shadow-md"
                                                >
                                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                    Edit
                                                </Link>
                                                <button
                                                    onClick={() => {
                                                        setProductToDelete(product);
                                                        setShowModal(true);
                                                    }}
                                                    disabled={processing}
                                                    className="inline-flex items-center px-4 py-2 text-red-600 hover:text-white hover:bg-red-600 rounded-xl text-sm font-semibold transition-all duration-300 hover:shadow-md border border-red-300 hover:border-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    {processing && productToDelete?.id === product.id ? (
                                                        <span className="flex items-center">
                                                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                            </svg>
                                                            Deleting...
                                                        </span>
                                                    ) : (
                                                        <>
                                                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                            </svg>
                                                            Delete
                                                        </>
                                                    )}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Empty State */}
                        {products.length === 0 && (
                            <div className="text-center py-16">
                                <div className="bg-white rounded-2xl p-8 max-w-md mx-auto">
                                    <div className="text-6xl mb-4">📦</div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">No Products Found</h3>
                                    <p className="text-gray-600 mb-6">Get started by creating your first product</p>
                                    <div className="mt-6">
                                        <Link
                                            href={route('products.create')}
                                            className="inline-flex items-center px-8 py-3.5 bg-gradient-to-r from-[#6366F1] to-blue-500 hover:from-blue-500 hover:to-[#6366F1] text-white rounded-xl text-base font-bold shadow-lg transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl border border-blue-600"
                                        >
                                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                            </svg>
                                            Add Your First Product
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Add New Product Button */}
                    {products.length > 0 && (
                        <div className="flex justify-end">
                            <Link
                                href={route('products.create')}
                                className="inline-flex items-center px-8 py-3.5 bg-gradient-to-r from-[#6366F1] to-blue-500 hover:from-blue-500 hover:to-[#6366F1] text-white rounded-xl text-base font-bold shadow-lg transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl border border-blue-600"
                            >
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                Add New Product
                            </Link>
                        </div>
                    )}
                </div>
            </AuthenticatedLayout>

            {/* Confirmation Modal - Kept exactly the same */}
            <ConfirmationModal
                show={showModal}
                title="Confirm Deletion"
                message="Are you sure you want to delete this product? This action cannot be undone."
                onConfirm={handleDeleteOptimized}
                onCancel={() => {
                    setShowModal(false);
                    setProductToDelete(null);
                }}
                processing={processing}
            />

            <Footer />
        </div>
    );
}