import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router, usePage } from '@inertiajs/react';
import Footer from '@/Components/Footer';
import Snackbar from '@/Components/Snackbar';
import React, { useState, useEffect } from 'react';
import { Description } from '@headlessui/react';

export default function ProductsCreate({ categories }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        product_name: '',
        price: '',
        moq: '',
        images: [],
        place_of_origin: '',
        brand_name: '',
        certification: '',
        model_number: '',
        packaging_details: '',
        delivery_time: '',
        payment_terms: '',
        supply_ability: '',
        pn: '',
        description: ''
    });

    const [snackbar, setSnackbar] = useState({
        show: false,
        message: '',
        type: 'success'
    });

    const [imagePreviews, setImagePreviews] = useState([]);

    // Handle multiple image selection
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            setData('images', files);
            const previews = files.map(file => URL.createObjectURL(file));
            setImagePreviews(previews);
        }
    };

    // Clean up preview URLs
    useEffect(() => {
        return () => {
            imagePreviews.forEach(preview => URL.revokeObjectURL(preview));
        };
    }, [imagePreviews]);

    const removeImage = (index) => {
        const newImages = [...data.images];
        const newPreviews = [...imagePreviews];
        
        newImages.splice(index, 1);
        newPreviews.splice(index, 1);
        
        setData('images', newImages);
        setImagePreviews(newPreviews);
        
        URL.revokeObjectURL(imagePreviews[index]);
    };

    const submit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        
        // Append all form data
        Object.keys(data).forEach(key => {
            if (key === 'images') {
                data.images.forEach(image => {
                    formData.append('images[]', image);
                });
            } else {
                formData.append(key, data[key]);
            }
        });

        post(route('products.store'), {
            data: formData,
            forceFormData: true,
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                reset();
                setImagePreviews([]);
                setSnackbar({
                    show: true,
                    message: 'Product created successfully!',
                    type: 'success'
                });
                setTimeout(() => {
                    router.visit(route('products.index'));
                }, 2000);
            },
            onError: (errors) => {
                console.log('Errors:', errors);
                setSnackbar({
                    show: true,
                    message: 'Error creating product!',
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
                <Head title="Create Product" />
                
                {/* Snackbar Component - Kept exactly the same */}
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
                        <Link href={route('products.index')} className="hover:text-white transition duration-300">Products</Link>
                        <span>/</span>
                        <span className="text-white font-semibold">Create Product</span>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                            Create <span className="text-[#6366F1]">Product</span>
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Add a new product to your inventory with all the necessary details
                        </p>
                    </div>

                    <div className="flex justify-center">
                        <div className="w-full max-w-4xl">
                            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                                {/* Form Header */}
                                <div className="px-8 py-6 bg-gradient-to-r from-gray-800 via-gray-900 to-black border-b border-gray-200">
                                    <h2 className="text-2xl font-bold text-white">
                                        Product Details
                                    </h2>
                                    <p className="text-gray-300 text-sm mt-2">Fill in all the required information below</p>
                                </div>

                                {/* Form Body */}
                                <form onSubmit={submit} className="p-8 bg-white">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Product Name */}
                                        <div className="md:col-span-2">
                                            <label htmlFor="product_name" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Product Name <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="product_name"
                                                name="product_name"
                                                value={data.product_name}
                                                onChange={(e) => setData('product_name', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="Enter product name"
                                                required
                                            />
                                            {errors.product_name && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.product_name}</p>
                                            )}
                                        </div>

                                        {/* Price */}
                                        <div>
                                            <label htmlFor="price" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Price ($) <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="number"
                                                step="0.01"
                                                id="price"
                                                name="price"
                                                value={data.price}
                                                onChange={(e) => setData('price', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="0.00"
                                                required
                                            />
                                            {errors.price && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.price}</p>
                                            )}
                                        </div>

                                        {/* MOQ */}
                                        <div>
                                            <label htmlFor="moq" className="block text-gray-800 text-lg font-semibold mb-3">
                                                MOQ <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="number"
                                                id="moq"
                                                name="moq"
                                                value={data.moq}
                                                onChange={(e) => setData('moq', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="Minimum order quantity"
                                                required
                                            />
                                            {errors.moq && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.moq}</p>
                                            )}
                                        </div>

                                        {/* Brand Name Dropdown */}
                                        <div>
                                            <label htmlFor="brand_name" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Brand Name <span className="text-red-600">*</span>
                                            </label>
                                            <select
                                                id="brand_name"
                                                name="brand_name"
                                                value={data.brand_name}
                                                onChange={(e) => setData('brand_name', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                required
                                            >
                                                <option value="">Select Brand</option>
                                                {categories && categories.map((category) => (
                                                    <option key={category.id} value={category.title}>
                                                        {category.title}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.brand_name && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.brand_name}</p>
                                            )}
                                        </div>

                                        {/* Place of Origin */}
                                        <div>
                                            <label htmlFor="place_of_origin" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Place of Origin <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="place_of_origin"
                                                name="place_of_origin"
                                                value={data.place_of_origin}
                                                onChange={(e) => setData('place_of_origin', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="Country of origin"
                                                required
                                            />
                                            {errors.place_of_origin && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.place_of_origin}</p>
                                            )}
                                        </div>

                                        {/* Model Number */}
                                        <div>
                                            <label htmlFor="model_number" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Model Number <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="model_number"
                                                name="model_number"
                                                value={data.model_number}
                                                onChange={(e) => setData('model_number', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="Model number"
                                                required
                                            />
                                            {errors.model_number && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.model_number}</p>
                                            )}
                                        </div>

                                        {/* Part Number (PN) */}
                                        <div>
                                            <label htmlFor="pn" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Part Number (PN) <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="pn"
                                                name="pn"
                                                value={data.pn}
                                                onChange={(e) => setData('pn', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="Part number"
                                                required
                                            />
                                            {errors.pn && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.pn}</p>
                                            )}
                                        </div>

                                        {/* Certification */}
                                        <div>
                                            <label htmlFor="certification" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Condition
                                            </label>
                                            <input
                                                type="text"
                                                id="certification"
                                                name="certification"
                                                value={data.certification}
                                                onChange={(e) => setData('certification', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="e.g. ISO 9001, CE"
                                            />
                                            {errors.certification && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.certification}</p>
                                            )}
                                        </div>

                                        
                                        {/* Delivery Time */}
                                        <div>
                                            <label htmlFor="delivery_time" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Delivery Time <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="delivery_time"
                                                name="delivery_time"
                                                value={data.delivery_time}
                                                onChange={(e) => setData('delivery_time', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="e.g. 15-30 days"
                                                required
                                            />
                                            {errors.delivery_time && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.delivery_time}</p>
                                            )}
                                        </div>

                                        {/* Payment Terms */}
                                        <div>
                                            <label htmlFor="payment_terms" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Payment Terms <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="payment_terms"
                                                name="payment_terms"
                                                value={data.payment_terms}
                                                onChange={(e) => setData('payment_terms', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="e.g. T/T, L/C"
                                                required
                                            />
                                            {errors.payment_terms && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.payment_terms}</p>
                                            )}
                                        </div>

                                        {/* Supply Ability */}
                                        <div>
                                            <label htmlFor="supply_ability" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Supply Ability <span className="text-red-600">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                id="supply_ability"
                                                name="supply_ability"
                                                value={data.supply_ability}
                                                onChange={(e) => setData('supply_ability', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                placeholder="e.g. 10000 units/month"
                                                required
                                            />
                                            {errors.supply_ability && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.supply_ability}</p>
                                            )}
                                        </div>

                                        {/* Multiple Image Upload */}
                                        <div className="md:col-span-2">
                                            <label htmlFor="images" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Product Images (Multiple)
                                            </label>
                                            <input
                                                type="file"
                                                id="images"
                                                name="images"
                                                multiple
                                                onChange={handleImageChange}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm"
                                                accept="image/*"
                                            />
                                            {errors.images && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.images}</p>
                                            )}
                                            
                                            {/* Image Previews */}
                                            {imagePreviews.length > 0 && (
                                                <div className="mt-6">
                                                    <p className="text-sm text-gray-600 mb-3 font-medium">Selected images:</p>
                                                    <div className="flex flex-wrap gap-4">
                                                        {imagePreviews.map((preview, index) => (
                                                            <div key={index} className="relative">
                                                                <img 
                                                                    src={preview} 
                                                                    alt={`Preview ${index + 1}`}
                                                                    className="w-24 h-24 object-cover rounded-xl border border-gray-200 shadow-sm"
                                                                />
                                                                <button
                                                                    type="button"
                                                                    onClick={() => removeImage(index)}
                                                                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors shadow-lg"
                                                                >
                                                                    ×
                                                                </button>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Packaging Details */}
                                        <div className="md:col-span-2">
                                            <label htmlFor="packaging_details" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Packaging Details
                                            </label>
                                            <textarea
                                                id="packaging_details"
                                                name="packaging_details"
                                                rows="3"
                                                value={data.packaging_details}
                                                onChange={(e) => setData('packaging_details', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm resize-vertical"
                                                placeholder="Describe packaging details..."
                                            ></textarea>
                                            {errors.packaging_details && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.packaging_details}</p>
                                            )}
                                        </div>

                                        <div className="md:col-span-2">
                                            <label htmlFor="packaging_details" className="block text-gray-800 text-lg font-semibold mb-3">
                                                Description
                                            </label>
                                            <textarea
                                                id="description"
                                                name="description"
                                                rows="3"
                                                value={data.description}
                                                onChange={(e) => setData('description', e.target.value)}
                                                className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-[#6366F1] transition-all duration-300 shadow-sm resize-vertical"
                                                placeholder="Describe packaging details..."
                                            ></textarea>
                                            {errors.description && (
                                                <p className="mt-2 text-sm text-red-600 font-medium">{errors.description}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Form Actions */}
                                    <div className="flex items-center justify-between pt-8 border-t border-gray-200 mt-8">
                                        <Link
                                            href={route('products.index')}
                                            className="px-8 py-3.5 text-gray-700 hover:text-gray-900 rounded-xl text-base font-semibold transition-all duration-300 hover:bg-gray-100 border border-gray-300 shadow-sm hover:shadow-md"
                                        >
                                            Cancel
                                        </Link>
                                        <button
                                            type="submit"
                                            onClick={() => setSnackbar({ show: true, message: 'Product added successfully!', type: 'success' })}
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
                                                    Create Product
                                                </span>
                                            )}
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